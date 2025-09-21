import requests
import sys
import time
from datetime import datetime

def test_email_functionality():
    """Test email functionality by submitting contact form and checking response"""
    
    print("📧 Testing Email Functionality...")
    print("="*50)
    
    base_url = "https://webdev-form.preview.emergentagent.com"
    api_url = f"{base_url}/api"
    
    # Test data for email
    test_data = {
        "name": "Email Test User",
        "email": "test.email@example.com",
        "subject": "Email Functionality Test",
        "message": f"This is an automated test to verify email functionality. Timestamp: {datetime.now().isoformat()}"
    }
    
    try:
        print(f"🔍 Sending test email via contact form...")
        print(f"   URL: {api_url}/contact")
        print(f"   Data: {test_data}")
        
        # Submit contact form
        response = requests.post(
            f"{api_url}/contact",
            json=test_data,
            headers={'Content-Type': 'application/json'},
            timeout=15  # Longer timeout for email sending
        )
        
        print(f"   Status Code: {response.status_code}")
        
        if response.status_code == 200:
            response_data = response.json()
            print(f"✅ Email functionality test PASSED")
            print(f"   Response ID: {response_data.get('id')}")
            print(f"   Status: {response_data.get('status')}")
            print(f"   Timestamp: {response_data.get('timestamp')}")
            
            if response_data.get('status') == 'sent':
                print(f"✅ Email marked as 'sent' - SMTP integration working")
                return True
            else:
                print(f"⚠️ Email status is not 'sent': {response_data.get('status')}")
                return False
                
        elif response.status_code == 500:
            print(f"❌ Email functionality test FAILED - Server error (likely SMTP issue)")
            print(f"   Response: {response.text}")
            return False
        else:
            print(f"❌ Email functionality test FAILED - Unexpected status code")
            print(f"   Response: {response.text}")
            return False
            
    except requests.exceptions.Timeout:
        print(f"❌ Email functionality test FAILED - Request timeout (SMTP might be slow)")
        return False
    except Exception as e:
        print(f"❌ Email functionality test FAILED - Error: {str(e)}")
        return False

def main():
    print("🚀 Starting Email Integration Testing...")
    
    success = test_email_functionality()
    
    print("\n" + "="*50)
    print("📊 EMAIL TEST SUMMARY")
    print("="*50)
    
    if success:
        print("✅ Email functionality is working correctly")
        print("✅ SMTP configuration is properly set up")
        print("✅ Contact form successfully sends emails")
        return 0
    else:
        print("❌ Email functionality has issues")
        print("❌ Check SMTP configuration and credentials")
        print("❌ Verify email server connectivity")
        return 1

if __name__ == "__main__":
    sys.exit(main())