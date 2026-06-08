#!/usr/bin/env python3
"""
Backend API Test Suite for Boma Kokičar
Tests all backend endpoints as specified in the review request
"""

import requests
import time
import json
from typing import Dict, Any

# Base URL from frontend/.env REACT_APP_BACKEND_URL
BASE_URL = "https://drive-auth.preview.emergentagent.com/api"

# Test credentials
REGULAR_USER = {
    "name": "Test User",
    "email": f"testuser_{int(time.time())}@example.com",  # Unique email
    "password": "test1234"
}

ADMIN_USER = {
    "name": "Admin User",
    "email": "kokicarboma@gmail.com",
    "password": "admin1234"
}

# Test results tracking
test_results = []


def log_test(test_name: str, passed: bool, details: str = ""):
    """Log test result"""
    status = "✅ PASS" if passed else "❌ FAIL"
    result = f"{status} - {test_name}"
    if details:
        result += f"\n    Details: {details}"
    print(result)
    test_results.append({
        "test": test_name,
        "passed": passed,
        "details": details
    })


def test_health_check():
    """Test 1: GET /api/ - health check"""
    print("\n=== Test 1: Health Check ===")
    try:
        response = requests.get(f"{BASE_URL}/", timeout=10)
        data = response.json()
        
        passed = (
            response.status_code == 200 and
            data.get("message") == "Boma Kokičar API" and
            data.get("status") == "ok"
        )
        
        log_test(
            "Health Check",
            passed,
            f"Status: {response.status_code}, Response: {data}"
        )
        return passed
    except Exception as e:
        log_test("Health Check", False, f"Exception: {str(e)}")
        return False


def test_get_products():
    """Test 2: GET /api/products - should return 4 products"""
    print("\n=== Test 2: Get Products ===")
    try:
        response = requests.get(f"{BASE_URL}/products", timeout=10)
        products = response.json()
        
        # Check response
        if response.status_code != 200:
            log_test("Get Products", False, f"Status code: {response.status_code}")
            return False, []
        
        # Check count
        if len(products) != 4:
            log_test("Get Products", False, f"Expected 4 products, got {len(products)}")
            return False, products
        
        # Check product names
        expected_names = ["Domaća Salata", "Sočni Paradajz", "Hrskava Paprika", "Mirisni Peršun"]
        actual_names = [p.get("name") for p in products]
        
        if set(actual_names) != set(expected_names):
            log_test("Get Products", False, f"Product names mismatch. Got: {actual_names}")
            return False, products
        
        # Check fields and no _id
        required_fields = ["id", "name", "description", "price", "unit", "image"]
        for product in products:
            if "_id" in product:
                log_test("Get Products", False, f"Product contains _id field: {product}")
                return False, products
            
            missing_fields = [f for f in required_fields if f not in product]
            if missing_fields:
                log_test("Get Products", False, f"Missing fields: {missing_fields} in product: {product}")
                return False, products
        
        log_test("Get Products", True, f"All 4 products returned correctly without _id")
        return True, products
    except Exception as e:
        log_test("Get Products", False, f"Exception: {str(e)}")
        return False, []


def test_register_user():
    """Test 3: POST /api/auth/register - register regular user"""
    print("\n=== Test 3: Register Regular User ===")
    try:
        response = requests.post(
            f"{BASE_URL}/auth/register",
            json=REGULAR_USER,
            timeout=10
        )
        
        if response.status_code != 200:
            log_test("Register User", False, f"Status: {response.status_code}, Response: {response.text}")
            return False, None
        
        data = response.json()
        
        # Check response structure
        if "token" not in data or "user" not in data:
            log_test("Register User", False, f"Missing token or user in response: {data}")
            return False, None
        
        user = data["user"]
        
        # Check user fields
        if user.get("is_admin") != False:
            log_test("Register User", False, f"Regular user should have is_admin=false, got: {user.get('is_admin')}")
            return False, data["token"]
        
        required_fields = ["id", "name", "email", "is_admin"]
        missing_fields = [f for f in required_fields if f not in user]
        if missing_fields:
            log_test("Register User", False, f"Missing user fields: {missing_fields}")
            return False, data["token"]
        
        log_test("Register User", True, f"User registered with is_admin=false, token received")
        return True, data["token"]
    except Exception as e:
        log_test("Register User", False, f"Exception: {str(e)}")
        return False, None


def test_login_user(email: str, password: str, test_name: str = "Login User"):
    """Test 4: POST /api/auth/login - login with credentials"""
    print(f"\n=== Test 4: {test_name} ===")
    try:
        response = requests.post(
            f"{BASE_URL}/auth/login",
            json={"email": email, "password": password},
            timeout=10
        )
        
        if response.status_code != 200:
            log_test(test_name, False, f"Status: {response.status_code}, Response: {response.text}")
            return False, None
        
        data = response.json()
        
        if "token" not in data or "user" not in data:
            log_test(test_name, False, f"Missing token or user in response: {data}")
            return False, None
        
        log_test(test_name, True, f"Login successful, token received")
        return True, data["token"]
    except Exception as e:
        log_test(test_name, False, f"Exception: {str(e)}")
        return False, None


def test_login_wrong_password(email: str):
    """Test 5: POST /api/auth/login - wrong password should return 401"""
    print("\n=== Test 5: Login with Wrong Password ===")
    try:
        response = requests.post(
            f"{BASE_URL}/auth/login",
            json={"email": email, "password": "wrongpassword123"},
            timeout=10
        )
        
        passed = response.status_code == 401
        
        log_test(
            "Login Wrong Password",
            passed,
            f"Status: {response.status_code} (expected 401)"
        )
        return passed
    except Exception as e:
        log_test("Login Wrong Password", False, f"Exception: {str(e)}")
        return False


def test_get_me(token: str):
    """Test 6: GET /api/auth/me - get current user info"""
    print("\n=== Test 6: Get Current User (/auth/me) ===")
    try:
        response = requests.get(
            f"{BASE_URL}/auth/me",
            headers={"Authorization": f"Bearer {token}"},
            timeout=10
        )
        
        if response.status_code != 200:
            log_test("Get Current User", False, f"Status: {response.status_code}, Response: {response.text}")
            return False
        
        user = response.json()
        
        required_fields = ["id", "name", "email", "is_admin"]
        missing_fields = [f for f in required_fields if f not in user]
        if missing_fields:
            log_test("Get Current User", False, f"Missing fields: {missing_fields}")
            return False
        
        log_test("Get Current User", True, f"User info retrieved: {user.get('email')}")
        return True
    except Exception as e:
        log_test("Get Current User", False, f"Exception: {str(e)}")
        return False


def test_register_admin():
    """Test 7: Register admin user and verify is_admin=true"""
    print("\n=== Test 7: Register/Login Admin User ===")
    try:
        # Try to register admin
        response = requests.post(
            f"{BASE_URL}/auth/register",
            json=ADMIN_USER,
            timeout=10
        )
        
        # If already registered (400), try login
        if response.status_code == 400:
            print("    Admin already registered, attempting login...")
            return test_login_user(ADMIN_USER["email"], ADMIN_USER["password"], "Admin Login")
        
        if response.status_code != 200:
            log_test("Register Admin", False, f"Status: {response.status_code}, Response: {response.text}")
            return False, None
        
        data = response.json()
        user = data.get("user", {})
        
        # Check is_admin is true
        if user.get("is_admin") != True:
            log_test("Register Admin", False, f"Admin user should have is_admin=true, got: {user.get('is_admin')}")
            return False, data.get("token")
        
        log_test("Register Admin", True, f"Admin registered with is_admin=true")
        return True, data["token"]
    except Exception as e:
        log_test("Register Admin", False, f"Exception: {str(e)}")
        return False, None


def test_create_order_anonymous():
    """Test 8: POST /api/orders - create order without auth (anonymous)"""
    print("\n=== Test 8: Create Order (Anonymous) ===")
    
    order_payload = {
        "customer": {
            "name": "Marko Markovic",
            "email": "marko@test.com",
            "phone": "+381 60 123 4567",
            "address": "Knez Mihailova 1",
            "city": "Beograd",
            "note": "Pozvati pre dostave"
        },
        "items": [
            {
                "id": "p1",
                "name": "Domaća Salata",
                "price": 30,
                "unit": "kg",
                "quantity": 2
            },
            {
                "id": "p2",
                "name": "Sočni Paradajz",
                "price": 80,
                "unit": "kg",
                "quantity": 1
            }
        ],
        "total": 140,
        "payment": "gotovina"
    }
    
    try:
        start_time = time.time()
        response = requests.post(
            f"{BASE_URL}/orders",
            json=order_payload,
            timeout=10
        )
        elapsed_time = time.time() - start_time
        
        if response.status_code != 200:
            log_test("Create Order Anonymous", False, f"Status: {response.status_code}, Response: {response.text}")
            return False, None
        
        data = response.json()
        
        # Check response fields
        required_fields = ["id", "status", "created_at"]
        missing_fields = [f for f in required_fields if f not in data]
        if missing_fields:
            log_test("Create Order Anonymous", False, f"Missing fields: {missing_fields}")
            return False, None
        
        # Check status is "nova"
        if data.get("status") != "nova":
            log_test("Create Order Anonymous", False, f"Expected status 'nova', got: {data.get('status')}")
            return False, data.get("id")
        
        # Check response time (should be under 2 seconds)
        if elapsed_time > 2.0:
            log_test("Create Order Anonymous", False, f"Response took {elapsed_time:.2f}s (expected < 2s)")
            return False, data.get("id")
        
        log_test("Create Order Anonymous", True, f"Order created in {elapsed_time:.2f}s with status 'nova'")
        return True, data.get("id")
    except Exception as e:
        log_test("Create Order Anonymous", False, f"Exception: {str(e)}")
        return False, None


def test_admin_orders_without_auth():
    """Test 9: GET /api/admin/orders without admin token - should return 401/403"""
    print("\n=== Test 9: Admin Orders Without Auth ===")
    try:
        response = requests.get(f"{BASE_URL}/admin/orders", timeout=10)
        
        passed = response.status_code in [401, 403]
        
        log_test(
            "Admin Orders Without Auth",
            passed,
            f"Status: {response.status_code} (expected 401 or 403)"
        )
        return passed
    except Exception as e:
        log_test("Admin Orders Without Auth", False, f"Exception: {str(e)}")
        return False


def test_admin_orders_with_auth(admin_token: str, expected_order_id: str = None):
    """Test 10: GET /api/admin/orders with admin token"""
    print("\n=== Test 10: Admin Orders With Auth ===")
    try:
        response = requests.get(
            f"{BASE_URL}/admin/orders",
            headers={"Authorization": f"Bearer {admin_token}"},
            timeout=10
        )
        
        if response.status_code != 200:
            log_test("Admin Orders With Auth", False, f"Status: {response.status_code}, Response: {response.text}")
            return False
        
        orders = response.json()
        
        if not isinstance(orders, list):
            log_test("Admin Orders With Auth", False, f"Expected list, got: {type(orders)}")
            return False
        
        # Check if our test order is in the list
        if expected_order_id:
            order_ids = [o.get("id") for o in orders]
            if expected_order_id not in order_ids:
                log_test("Admin Orders With Auth", False, f"Expected order {expected_order_id} not found in list")
                return False
        
        log_test("Admin Orders With Auth", True, f"Retrieved {len(orders)} orders")
        return True
    except Exception as e:
        log_test("Admin Orders With Auth", False, f"Exception: {str(e)}")
        return False


def test_admin_stats(admin_token: str):
    """Test 11: GET /api/admin/stats with admin token"""
    print("\n=== Test 11: Admin Stats ===")
    try:
        response = requests.get(
            f"{BASE_URL}/admin/stats",
            headers={"Authorization": f"Bearer {admin_token}"},
            timeout=10
        )
        
        if response.status_code != 200:
            log_test("Admin Stats", False, f"Status: {response.status_code}, Response: {response.text}")
            return False
        
        stats = response.json()
        
        # Check required fields
        required_fields = ["total_orders", "by_status", "total_revenue"]
        missing_fields = [f for f in required_fields if f not in stats]
        if missing_fields:
            log_test("Admin Stats", False, f"Missing fields: {missing_fields}")
            return False
        
        # Check by_status structure
        by_status = stats.get("by_status", {})
        expected_statuses = ["nova", "potvrdjena", "isporucena", "otkazana"]
        for status in expected_statuses:
            if status not in by_status:
                log_test("Admin Stats", False, f"Missing status '{status}' in by_status")
                return False
        
        log_test("Admin Stats", True, f"Stats: {stats}")
        return True
    except Exception as e:
        log_test("Admin Stats", False, f"Exception: {str(e)}")
        return False


def test_admin_update_order_status(admin_token: str, order_id: str):
    """Test 12: PATCH /api/admin/orders/{order_id}/status"""
    print("\n=== Test 12: Admin Update Order Status ===")
    try:
        response = requests.patch(
            f"{BASE_URL}/admin/orders/{order_id}/status",
            headers={"Authorization": f"Bearer {admin_token}"},
            json={"status": "potvrdjena"},
            timeout=10
        )
        
        if response.status_code != 200:
            log_test("Admin Update Order Status", False, f"Status: {response.status_code}, Response: {response.text}")
            return False
        
        updated_order = response.json()
        
        # Check status was updated
        if updated_order.get("status") != "potvrdjena":
            log_test("Admin Update Order Status", False, f"Expected status 'potvrdjena', got: {updated_order.get('status')}")
            return False
        
        log_test("Admin Update Order Status", True, f"Order status updated to 'potvrdjena'")
        return True
    except Exception as e:
        log_test("Admin Update Order Status", False, f"Exception: {str(e)}")
        return False


def run_all_tests():
    """Run all backend tests in sequence"""
    print("=" * 60)
    print("BOMA KOKIČAR BACKEND API TEST SUITE")
    print("=" * 60)
    print(f"Base URL: {BASE_URL}")
    print(f"Regular User Email: {REGULAR_USER['email']}")
    print(f"Admin Email: {ADMIN_USER['email']}")
    print("=" * 60)
    
    # Test 1: Health check
    test_health_check()
    
    # Test 2: Get products
    products_passed, products = test_get_products()
    
    # Test 3: Register regular user
    register_passed, user_token = test_register_user()
    
    # Test 4: Login with regular user
    if register_passed and user_token:
        test_login_user(REGULAR_USER["email"], REGULAR_USER["password"])
    
    # Test 5: Login with wrong password
    if register_passed:
        test_login_wrong_password(REGULAR_USER["email"])
    
    # Test 6: Get current user info
    if user_token:
        test_get_me(user_token)
    
    # Test 7: Register/Login admin
    admin_passed, admin_token = test_register_admin()
    
    # Test 8: Create order (anonymous)
    order_passed, order_id = test_create_order_anonymous()
    
    # Test 9: Admin orders without auth
    test_admin_orders_without_auth()
    
    # Test 10: Admin orders with auth
    if admin_token:
        test_admin_orders_with_auth(admin_token, order_id)
    
    # Test 11: Admin stats
    if admin_token:
        test_admin_stats(admin_token)
    
    # Test 12: Update order status
    if admin_token and order_id:
        test_admin_update_order_status(admin_token, order_id)
    
    # Summary
    print("\n" + "=" * 60)
    print("TEST SUMMARY")
    print("=" * 60)
    
    passed_count = sum(1 for r in test_results if r["passed"])
    total_count = len(test_results)
    
    print(f"\nTotal Tests: {total_count}")
    print(f"Passed: {passed_count}")
    print(f"Failed: {total_count - passed_count}")
    
    if passed_count == total_count:
        print("\n🎉 ALL TESTS PASSED!")
    else:
        print("\n⚠️  SOME TESTS FAILED")
        print("\nFailed Tests:")
        for r in test_results:
            if not r["passed"]:
                print(f"  ❌ {r['test']}")
                if r["details"]:
                    print(f"     {r['details']}")
    
    print("=" * 60)
    
    return passed_count == total_count


if __name__ == "__main__":
    success = run_all_tests()
    exit(0 if success else 1)
