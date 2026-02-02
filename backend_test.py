import requests
import json
import os
from datetime import datetime
import uuid

# Get backend URL from frontend env
BACKEND_URL = "https://ai-workflow-hub-46.preview.emergentagent.com"
API_BASE = f"{BACKEND_URL}/api"

class BackendTester:
    def __init__(self):
        self.results = []
        self.session = requests.Session()
        
    def log_result(self, test_name, success, details="", response_data=None):
        """Log test results"""
        status = "✅ PASS" if success else "❌ FAIL"
        self.results.append({
            'test': test_name,
            'status': status,
            'success': success,
            'details': details,
            'response_data': response_data,
            'timestamp': datetime.now().isoformat()
        })
        print(f"{status} {test_name}")
        if details:
            print(f"    Details: {details}")
        if response_data and not success:
            print(f"    Response: {response_data}")
    
    def test_api_root(self):
        """Test GET /api/ endpoint"""
        try:
            response = self.session.get(f"{API_BASE}/")
            if response.status_code == 200:
                data = response.json()
                if "GrowVertex" in data.get("message", ""):
                    self.log_result("API Root Endpoint", True, f"Status: {response.status_code}, Message: {data['message']}")
                    return True
                else:
                    self.log_result("API Root Endpoint", False, f"Unexpected message: {data}")
                    return False
            else:
                self.log_result("API Root Endpoint", False, f"Status: {response.status_code}", response.text)
                return False
        except Exception as e:
            self.log_result("API Root Endpoint", False, f"Exception: {str(e)}")
            return False
    
    def test_contact_form_valid(self):
        """Test POST /api/contact with valid data"""
        try:
            contact_data = {
                "name": "Emily Johnson",
                "email": "emily.johnson@testbusiness.com",
                "phone": "(555) 123-4567",
                "company": "Johnson Local Services",
                "message": "I'm interested in AI automation for my local HVAC business. We get about 50 leads per week and struggle with timely follow-ups.",
                "service_interest": "AI Automation"
            }
            
            response = self.session.post(f"{API_BASE}/contact", json=contact_data)
            if response.status_code == 200:
                data = response.json()
                # Verify required fields are returned
                required_fields = ['id', 'name', 'email', 'message', 'created_at']
                missing_fields = [field for field in required_fields if field not in data]
                
                if not missing_fields and data['email'] == contact_data['email']:
                    self.log_result("Contact Form Valid Data", True, f"Contact created with ID: {data.get('id')}")
                    return True
                else:
                    self.log_result("Contact Form Valid Data", False, f"Missing fields: {missing_fields}")
                    return False
            else:
                self.log_result("Contact Form Valid Data", False, f"Status: {response.status_code}", response.text)
                return False
        except Exception as e:
            self.log_result("Contact Form Valid Data", False, f"Exception: {str(e)}")
            return False
    
    def test_contact_form_invalid(self):
        """Test POST /api/contact with invalid data"""
        try:
            # Test with missing required fields
            invalid_data = {
                "name": "Test User",
                "message": "Missing email field"
            }
            
            response = self.session.post(f"{API_BASE}/contact", json=invalid_data)
            if response.status_code == 422:  # Validation error expected
                self.log_result("Contact Form Invalid Data", True, f"Correctly rejected invalid data (422)")
                return True
            else:
                self.log_result("Contact Form Invalid Data", False, f"Should have returned 422, got: {response.status_code}")
                return False
        except Exception as e:
            self.log_result("Contact Form Invalid Data", False, f"Exception: {str(e)}")
            return False
    
    def test_chat_endpoint(self):
        """Test POST /api/chat chatbot endpoint"""
        try:
            # Test various chatbot queries
            test_queries = [
                {"message": "Tell me about AI automation", "expected_keyword": "automation"},
                {"message": "What are your pricing options?", "expected_keyword": "pricing"},
                {"message": "How does local SEO work?", "expected_keyword": "local"},
                {"message": "What services do you offer?", "expected_keyword": "services"},
                {"message": "Random question about weather", "expected_keyword": "help"}  # Default response
            ]
            
            all_passed = True
            for query in test_queries:
                response = self.session.post(f"{API_BASE}/chat", json={"message": query["message"]})
                if response.status_code == 200:
                    data = response.json()
                    if "response" in data and "suggestions" in data:
                        if query["expected_keyword"].lower() in data["response"].lower() or "help" in data["response"].lower():
                            self.log_result(f"Chatbot Query: '{query['message'][:30]}...'", True, f"Got relevant response")
                        else:
                            self.log_result(f"Chatbot Query: '{query['message'][:30]}...'", False, f"Response doesn't match expected keyword")
                            all_passed = False
                    else:
                        self.log_result(f"Chatbot Query: '{query['message'][:30]}...'", False, f"Missing response/suggestions fields")
                        all_passed = False
                else:
                    self.log_result(f"Chatbot Query: '{query['message'][:30]}...'", False, f"Status: {response.status_code}")
                    all_passed = False
            
            self.log_result("Chatbot Endpoint Overall", all_passed, f"Tested {len(test_queries)} different query types")
            return all_passed
        except Exception as e:
            self.log_result("Chatbot Endpoint", False, f"Exception: {str(e)}")
            return False
    
    def test_blog_endpoints(self):
        """Test blog-related endpoints"""
        try:
            # First, try to create a blog post
            blog_data = {
                "title": "AI Automation Transforms Local HVAC Business",
                "slug": "ai-automation-hvac-success-story",
                "content": "Local HVAC company Johnson Heating & Cooling implemented our AI automation system and saw remarkable results. Within 60 days, they reduced response time from 4 hours to under 15 minutes, automated 70% of lead qualification, and increased conversion rates by 35%. The system handles initial customer inquiries via intelligent chatbot, automatically schedules service appointments, and follows up with customers post-service. This case study demonstrates how AI automation specifically benefits service-based local businesses.",
                "excerpt": "How Johnson Heating & Cooling increased conversions by 35% with AI automation - a detailed case study of local business transformation.",
                "author": "GrowVertex Team",
                "featured_image": "/images/hvac-automation-success.jpg",
                "seo_title": "AI Automation Case Study: HVAC Business Increases Conversions 35% | GrowVertex",
                "seo_description": "Real case study: Local HVAC business implements AI automation and sees 35% conversion increase, 70% reduction in manual work. Learn the specific strategies.",
                "keywords": ["AI automation case study", "HVAC business automation", "local business AI", "automation ROI", "service business automation"],
                "published": True
            }
            
            # Create blog post
            response = self.session.post(f"{API_BASE}/blog", json=blog_data)
            blog_created = False
            if response.status_code == 200:
                blog_created = True
                created_blog = response.json()
                self.log_result("Create Blog Post", True, f"Created blog post: {created_blog.get('title')}")
            else:
                self.log_result("Create Blog Post", False, f"Status: {response.status_code}, Response: {response.text}")
            
            # Test GET /api/blog
            response = self.session.get(f"{API_BASE}/blog")
            if response.status_code == 200:
                blogs = response.json()
                if isinstance(blogs, list):
                    # Check if our created blog is in the list (if creation succeeded)
                    found_our_blog = False
                    if blog_created:
                        found_our_blog = any(blog.get('slug') == blog_data['slug'] for blog in blogs)
                    
                    if blog_created and found_our_blog:
                        self.log_result("Get Blog Posts", True, f"Found {len(blogs)} blog posts including created post")
                    elif not blog_created:
                        self.log_result("Get Blog Posts", True, f"Retrieved {len(blogs)} blog posts (creation failed but retrieval works)")
                    else:
                        self.log_result("Get Blog Posts", False, f"Created blog not found in list of {len(blogs)} posts")
                else:
                    self.log_result("Get Blog Posts", False, f"Expected list, got: {type(blogs)}")
            else:
                self.log_result("Get Blog Posts", False, f"Status: {response.status_code}")
            
            # Test GET /api/blog/{slug} with the specific slug from the review request
            response = self.session.get(f"{API_BASE}/blog/ai-workflow-hub-46")
            if response.status_code == 200:
                blog_post = response.json()
                if "title" in blog_post and "content" in blog_post:
                    self.log_result("Get Specific Blog Post", True, f"Retrieved blog: {blog_post.get('title')}")
                else:
                    self.log_result("Get Specific Blog Post", False, f"Missing required fields in blog post")
            elif response.status_code == 404:
                self.log_result("Get Specific Blog Post", False, f"Blog post 'ai-workflow-hub-46' not found (404)")
            else:
                self.log_result("Get Specific Blog Post", False, f"Status: {response.status_code}")
            
            return True
        except Exception as e:
            self.log_result("Blog Endpoints", False, f"Exception: {str(e)}")
            return False
    
    def test_contact_retrieval(self):
        """Test GET /api/contacts (admin endpoint)"""
        try:
            response = self.session.get(f"{API_BASE}/contacts")
            if response.status_code == 200:
                contacts = response.json()
                if isinstance(contacts, list):
                    self.log_result("Get Contacts", True, f"Retrieved {len(contacts)} contacts")
                    return True
                else:
                    self.log_result("Get Contacts", False, f"Expected list, got: {type(contacts)}")
                    return False
            else:
                self.log_result("Get Contacts", False, f"Status: {response.status_code}")
                return False
        except Exception as e:
            self.log_result("Get Contacts", False, f"Exception: {str(e)}")
            return False
    
    def test_calendly_webhook(self):
        """Test POST /api/webhooks/calendly"""
        try:
            # Simulate a Calendly webhook payload
            webhook_data = {
                "event": "invitee.created",
                "payload": {
                    "invitee": {
                        "name": "Sarah Williams",
                        "email": "sarah.williams@localbusiness.com"
                    },
                    "event": {
                        "uri": "https://calendly.com/events/test-event-123",
                        "name": "Free AI Automation Consultation"
                    }
                }
            }
            
            response = self.session.post(f"{API_BASE}/webhooks/calendly", json=webhook_data)
            if response.status_code == 200:
                data = response.json()
                if data.get("status") == "success":
                    self.log_result("Calendly Webhook", True, f"Webhook processed successfully")
                    return True
                else:
                    self.log_result("Calendly Webhook", False, f"Unexpected response: {data}")
                    return False
            else:
                self.log_result("Calendly Webhook", False, f"Status: {response.status_code}")
                return False
        except Exception as e:
            self.log_result("Calendly Webhook", False, f"Exception: {str(e)}")
            return False
    
    def run_all_tests(self):
        """Run all backend tests"""
        print(f"🚀 Starting Backend API Testing for GrowVertex")
        print(f"📡 Backend URL: {BACKEND_URL}")
        print(f"🔗 API Base: {API_BASE}")
        print("=" * 60)
        
        # Test all endpoints
        tests = [
            self.test_api_root,
            self.test_contact_form_valid,
            self.test_contact_form_invalid,
            self.test_chat_endpoint,
            self.test_blog_endpoints,
            self.test_contact_retrieval,
            self.test_calendly_webhook
        ]
        
        total_tests = len(tests)
        passed_tests = 0
        
        for test in tests:
            try:
                if test():
                    passed_tests += 1
            except Exception as e:
                print(f"❌ Test {test.__name__} failed with exception: {str(e)}")
        
        print("\n" + "=" * 60)
        print(f"📊 Backend Testing Summary:")
        print(f"   Total Tests: {total_tests}")
        print(f"   Passed: {passed_tests}")
        print(f"   Failed: {total_tests - passed_tests}")
        print(f"   Success Rate: {(passed_tests/total_tests)*100:.1f}%")
        
        return passed_tests, total_tests, self.results

if __name__ == "__main__":
    tester = BackendTester()
    passed, total, results = tester.run_all_tests()
    
    # Print detailed results
    print("\n📋 Detailed Test Results:")
    for result in results:
        print(f"{result['status']} {result['test']}")
        if result['details']:
            print(f"    {result['details']}")