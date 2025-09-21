import requests
import sys
from datetime import datetime
import json

class PortfolioAPITester:
    def __init__(self, base_url="https://webdev-form.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.failed_tests = []

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}" if endpoint else f"{self.api_url}/"
        if headers is None:
            headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)
            else:
                print(f"❌ Unsupported method: {method}")
                self.failed_tests.append(f"{name} - Unsupported method")
                return False, {}

            print(f"   Status Code: {response.status_code}")
            
            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    print(f"   Response: {json.dumps(response_data, indent=2)}")
                    return True, response_data
                except:
                    print(f"   Response: {response.text}")
                    return True, {"text": response.text}
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text}")
                self.failed_tests.append(f"{name} - Expected {expected_status}, got {response.status_code}")
                return False, {}

        except requests.exceptions.Timeout:
            print(f"❌ Failed - Request timeout")
            self.failed_tests.append(f"{name} - Request timeout")
            return False, {}
        except requests.exceptions.ConnectionError:
            print(f"❌ Failed - Connection error")
            self.failed_tests.append(f"{name} - Connection error")
            return False, {}
        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.failed_tests.append(f"{name} - Error: {str(e)}")
            return False, {}

    def test_root_endpoint(self):
        """Test GET /api/ endpoint"""
        return self.run_test(
            "Root API Endpoint",
            "GET",
            "",
            200
        )

    def test_contact_form_valid(self):
        """Test contact form with valid data"""
        test_data = {
            "name": "Test User",
            "email": "test@example.com",
            "subject": "Test Subject",
            "message": "This is a test message from the automated test suite."
        }
        
        return self.run_test(
            "Contact Form - Valid Data",
            "POST",
            "contact",
            200,
            data=test_data
        )

    def test_contact_form_missing_name(self):
        """Test contact form with missing name"""
        test_data = {
            "email": "test@example.com",
            "subject": "Test Subject",
            "message": "This is a test message."
        }
        
        return self.run_test(
            "Contact Form - Missing Name",
            "POST",
            "contact",
            422,  # Validation error
            data=test_data
        )

    def test_contact_form_invalid_email(self):
        """Test contact form with invalid email"""
        test_data = {
            "name": "Test User",
            "email": "invalid-email",
            "subject": "Test Subject",
            "message": "This is a test message."
        }
        
        return self.run_test(
            "Contact Form - Invalid Email",
            "POST",
            "contact",
            422,  # Validation error
            data=test_data
        )

    def test_contact_form_empty_message(self):
        """Test contact form with empty message"""
        test_data = {
            "name": "Test User",
            "email": "test@example.com",
            "subject": "Test Subject",
            "message": ""
        }
        
        return self.run_test(
            "Contact Form - Empty Message",
            "POST",
            "contact",
            422,  # Validation error
            data=test_data
        )

    def test_status_endpoints(self):
        """Test status check endpoints"""
        # Test GET status
        success1, _ = self.run_test(
            "Get Status Checks",
            "GET",
            "status",
            200
        )
        
        # Test POST status
        test_data = {
            "client_name": "test_client"
        }
        success2, _ = self.run_test(
            "Create Status Check",
            "POST",
            "status",
            200,
            data=test_data
        )
        
        return success1 and success2

    def print_summary(self):
        """Print test summary"""
        print(f"\n" + "="*60)
        print(f"📊 TEST SUMMARY")
        print(f"="*60)
        print(f"Total Tests: {self.tests_run}")
        print(f"Passed: {self.tests_passed}")
        print(f"Failed: {len(self.failed_tests)}")
        print(f"Success Rate: {(self.tests_passed/self.tests_run)*100:.1f}%")
        
        if self.failed_tests:
            print(f"\n❌ FAILED TESTS:")
            for i, failed_test in enumerate(self.failed_tests, 1):
                print(f"   {i}. {failed_test}")
        
        print(f"="*60)

def main():
    print("🚀 Starting Portfolio API Testing...")
    print("="*60)
    
    tester = PortfolioAPITester()
    
    # Test all endpoints
    print("\n📡 Testing API Endpoints...")
    tester.test_root_endpoint()
    
    print("\n📝 Testing Contact Form...")
    tester.test_contact_form_valid()
    tester.test_contact_form_missing_name()
    tester.test_contact_form_invalid_email()
    tester.test_contact_form_empty_message()
    
    print("\n📊 Testing Status Endpoints...")
    tester.test_status_endpoints()
    
    # Print final summary
    tester.print_summary()
    
    # Return appropriate exit code
    return 0 if len(tester.failed_tests) == 0 else 1

if __name__ == "__main__":
    sys.exit(main())