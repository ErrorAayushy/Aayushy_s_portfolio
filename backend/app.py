from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address
from flask_talisman import Talisman
import os
from datetime import datetime, timezone
import re
import smtplib
from email.mime.text import MIMEText
from dotenv import load_dotenv
load_dotenv()
from email_utils import notify_admin, auto_reply_user
import os
import certifi

os.environ["SSL_CERT_FILE"] = certifi.where()
os.environ["REQUESTS_CA_BUNDLE"] = certifi.where()



app = Flask(__name__, static_folder='../dist', static_url_path='/')
BASE_DIR = os.path.abspath(os.path.dirname(__file__))
app.config['SQLALCHEMY_DATABASE_URI'] = f"sqlite:///{os.path.join(BASE_DIR, 'portfolio.db')}"
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['SECRET_KEY'] = os.environ.get('SECRET_KEY', 'dev-secret-key-change-in-prod')

import json
from pathlib import Path

DATA_DIR = Path(__file__).parent / "data"
DATA_DIR.mkdir(exist_ok=True)

CONTACT_FILE = DATA_DIR / "contacts.json"
ACCESS_FILE = DATA_DIR / "access_requests.json"

def append_json(file_path, new_data):
    if file_path.exists():
        with open(file_path, "r", encoding="utf-8") as f:
            data = json.load(f)
    else:
        data = []

    data.append(new_data)

    with open(file_path, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2)


# Security: CORS
CORS(app, resources={r"/api/*": {"origins": "*"}})

# Security: Headers 
Talisman(app, content_security_policy=None, force_https=False) 

# Security: Rate Limiting
limiter = Limiter(
    get_remote_address,
    app=app,
    default_limits=["200 per day", "50 per hour"],
    storage_uri="memory://"
)

db = SQLAlchemy(app)

# --- Database Models ---
class ContactMessage(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(100), nullable=False)
    message = db.Column(db.Text, nullable=False)
    ip_address = db.Column(db.String(50))
    timestamp = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))

class AccessRequest(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    handle = db.Column(db.String(100), nullable=False)
    reason = db.Column(db.String(255), nullable=False)
    status = db.Column(db.String(20), default='approved') # auto-approve for now if regex passes
    ip_address = db.Column(db.String(50))
    timestamp = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))

# --- Helpers ---
def validate_handle(handle: str) -> bool:
    if not handle:
        return False

    handle = handle.strip()

    # allow full URLs (linkedin / github)
    if handle.startswith("http://") or handle.startswith("https://"):
        return len(handle) <= 200

    # allow @username
    if handle.startswith("@"):
        core = handle[1:]
        return bool(re.match(r'^[a-zA-Z0-9._-]{3,30}$', core))

    # allow plain username
    return bool(re.match(r'^[a-zA-Z0-9._-]{3,30}$', handle))

def send_email_notification(subject, body):
    try:
        msg = MIMEText(body)
        msg["Subject"] = subject
        msg["From"] = os.getenv("EMAIL_USER")
        msg["To"] = os.getenv("EMAIL_USER")

        with smtplib.SMTP_SSL("smtp.gmail.com", 465) as server:
            server.login(os.getenv("EMAIL_USER"), os.getenv("EMAIL_PASS"))
            server.send_message(msg)
    except smtplib.SMTPAuthenticationError:
        print("\n❌ GMAIL AUTH ERROR: App Password Required")
        print("👉 Go to: https://myaccount.google.com/apppasswords")
        print("👉 Create an App Password and update your .env file.\n")
        # Do not raise, so the user's message is still saved/acknowledged
    except Exception as e:
        print(f"❌ EMAIL ERROR: {e}")
        # Do not raise



# --- Routes ---

@app.route('/')
def serve():
    return send_from_directory(app.static_folder, 'index.html')

@app.route('/<path:path>')
def static_proxy(path):
    return send_from_directory(app.static_folder, path)

@app.route('/api/contact', methods=['POST'])
@limiter.limit("5 per minute")
def contact():
    print("✅ /api/contact HIT")

    data = request.get_json(silent=True)
    print("📦 CONTACT DATA:", data)
    print("📩 RAW DATA:", request.data)

    if not data:
        print("❌ NO JSON RECEIVED")
        return jsonify({'error': 'No JSON received'}), 400

    clean_name = re.sub('<[^<]+?>', '', data['name'])
    clean_message = re.sub('<[^<]+?>', '', data['message'])
    
    new_message = ContactMessage(
        name=clean_name,
        email=data['email'],
        message=clean_message,
        ip_address=get_remote_address()
    )
    
    try:
        db.session.add(new_message)
        db.session.commit()

        ip = get_remote_address()

        # notify me
        notify_admin(clean_name, data["email"], clean_message, ip)

        # auto-reply to user
        auto_reply_user(clean_name, data["email"], clean_message)

        return jsonify({'message': 'Message sent successfully!', 'status': 'success'}), 200

    except Exception as e:
        print("CONTACT ERROR:", e)
        return jsonify({'error': 'Internal server error'}), 500



@app.route('/api/verify-social', methods=['POST'])
@limiter.limit("5 per hour")
def verify_social():
    print("✅ /api/verify-social HIT")

    data = request.get_json(silent=True)
    print("📦 VERIFY DATA:", data)
    print("📩 RAW DATA:", request.data)

    if not data:
        print("❌ NO JSON RECEIVED")
        return jsonify({'error': 'No JSON received'}), 400


    handle = data['handle']
    
    # Anti-bot / Identity Check
    if not validate_handle(handle):
         return jsonify({'error': 'Invalid handle format', 'status': 'rejected'}), 400

    # Log Request
    log = AccessRequest(
        name=re.sub('<[^<]+?>', '', data['name']),
        handle=handle,
        reason=re.sub('<[^<]+?>', '', data['reason']),
        ip_address=get_remote_address()
    )
    
    db.session.add(log)
    db.session.commit()
    append_json(ACCESS_FILE, {
    "name": data["name"],
    "handle": handle,
    "reason": data["reason"],
    "ip": get_remote_address(),
    "timestamp": datetime.now(timezone.utc).isoformat()
})


    # Return Protected Links
    links = {
        'github': 'https://github.com/ErrorAayushy',
        'linkedin': 'https://www.linkedin.com/in/aayushy-sirsolkar-1b54a927b/'
    }
    
    return jsonify({'status': 'verified', 'links': links}), 200


# --- Hidden Watermark Route ---
@app.route('/api/status', methods=['GET'])
def status():
    response = jsonify({'status': 'operational', 'version': '1.0.0'})
    response.headers['X-Author-Signature'] = '@sd'
    response.headers['X-Developed-By'] = 'Aayushy S'
    return response

# Initialize DB
with app.app_context():
    db.create_all()

if __name__ == '__main__':
    app.run()
