/**
 * CampusConnect - Automated System & API Test Suite
 * Corresponds to Activity J (System Testing & QA) in the Industrial Training Report
 */

const http = require('http');

const PORT = process.env.PORT || 5050;
const BASE_URL = `http://localhost:${PORT}`;

function makeRequest(method, path, body = null, token = null) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, BASE_URL);
    const options = {
      method,
      hostname: url.hostname,
      port: url.port,
      path: url.pathname + url.search,
      headers: {
        'Content-Type': 'application/json'
      }
    };

    if (token) {
      options.headers['Authorization'] = `Bearer ${token}`;
    }

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data || '{}');
          resolve({ status: res.statusCode, body: parsed });
        } catch (e) {
          resolve({ status: res.statusCode, raw: data });
        }
      });
    });

    req.on('error', reject);

    if (body) {
      req.write(JSON.stringify(body));
    }
    req.end();
  });
}

async function runTests() {
  console.log('🧪 Starting CampusConnect Automated API Test Suite...\n');
  let passed = 0;
  let failed = 0;

  function assert(condition, message) {
    if (condition) {
      console.log(`  ✅ PASS: ${message}`);
      passed++;
    } else {
      console.error(`  ❌ FAIL: ${message}`);
      failed++;
    }
  }

  try {
    // Test 1: Health check
    console.log('Test Group 1: Server Status & Health');
    const health = await makeRequest('GET', '/api/health');
    assert(health.status === 200 && health.body.status === 'online', 'Server health endpoint responds 200 OK');

    // Test 2: Student Login
    console.log('\nTest Group 2: Authentication & Roles');
    const studentLogin = await makeRequest('POST', '/api/auth/login', {
      email: 'ansh.student@mait.ac.in',
      password: 'password123'
    });
    assert(studentLogin.status === 200 && studentLogin.body.token, 'Student authentication succeeds and returns JWT');
    const studentToken = studentLogin.body.token;

    // Test 3: Faculty Login
    const facultyLogin = await makeRequest('POST', '/api/auth/login', {
      email: 'neetu.faculty@mait.ac.in',
      password: 'password123'
    });
    assert(facultyLogin.status === 200 && facultyLogin.body.user.role === 'faculty', 'Faculty authentication succeeds with role faculty');
    const facultyToken = facultyLogin.body.token;

    // Test 4: Club Admin Login
    const clubLogin = await makeRequest('POST', '/api/auth/login', {
      email: 'acm.admin@mait.ac.in',
      password: 'password123'
    });
    assert(clubLogin.status === 200 && clubLogin.body.user.role === 'club_admin', 'Club Admin authentication succeeds');
    const clubToken = clubLogin.body.token;

    // Test 5: Events Listing
    console.log('\nTest Group 3: Events & Filtering');
    const eventsRes = await makeRequest('GET', '/api/events');
    assert(eventsRes.status === 200 && Array.isArray(eventsRes.body.events), 'Public approved events fetched successfully');

    // Test 6: Create Event Proposal (Club Admin)
    console.log('\nTest Group 4: Event Proposal & Approval Workflow');
    const newEvent = {
      title: 'Automated Test Hack Event ' + Date.now(),
      description: 'API integration test event verification',
      category: 'Technical',
      organizerClub: 'ACM Student Chapter',
      date: '2026-12-15',
      venue: 'Lab 5',
      capacity: 10
    };
    const createRes = await makeRequest('POST', '/api/events', newEvent, clubToken);
    assert(createRes.status === 201 && createRes.body.event.status === 'pending_approval', 'Club admin can propose new event with pending_approval status');
    const createdEventId = createRes.body.event._id;

    // Test 7: Faculty Approves Event
    const approveRes = await makeRequest('PUT', `/api/events/${createdEventId}/approve`, {
      approvalNotes: 'Verified and approved in automated test suite'
    }, facultyToken);
    assert(approveRes.status === 200 && approveRes.body.event.status === 'approved', 'Faculty coordinator can approve pending event');

    // Test 8: Student Registers for Event
    console.log('\nTest Group 5: Online Registration & Seat Limits');
    const regRes = await makeRequest('POST', `/api/registrations/${createdEventId}`, {}, studentToken);
    assert(regRes.status === 201 && regRes.body.registration.ticketCode, 'Student can register and receive unique ticket pass');

    // Test 9: Prevent Duplicate Registration
    const dupRes = await makeRequest('POST', `/api/registrations/${createdEventId}`, {}, studentToken);
    assert(dupRes.status === 400, 'Duplicate registration attempt is rejected with 400 error');

    // Test 10: Cancel Registration
    const regId = regRes.body.registration._id;
    const cancelRes = await makeRequest('PUT', `/api/registrations/${regId}/cancel`, {}, studentToken);
    assert(cancelRes.status === 200 && cancelRes.body.registration.status === 'cancelled', 'Student can cancel registration and free up seat');

    // Test 11: Analytics Endpoint
    console.log('\nTest Group 6: Analytics & Dashboard Metrics');
    const analyticsRes = await makeRequest('GET', '/api/analytics', null, facultyToken);
    assert(analyticsRes.status === 200 && analyticsRes.body.summary.totalEvents > 0, 'Faculty can access comprehensive participation analytics');

    // Test 12: Notifications
    console.log('\nTest Group 7: In-App Notifications');
    const notifsRes = await makeRequest('GET', '/api/notifications', null, studentToken);
    assert(notifsRes.status === 200 && Array.isArray(notifsRes.body.notifications), 'User notifications retrieved successfully');

    console.log(`\n========================================`);
    console.log(`Test Execution Summary: ${passed} Passed, ${failed} Failed`);
    console.log(`========================================\n`);

    if (failed > 0) process.exit(1);
  } catch (err) {
    console.error('Test execution failed with error:', err);
    process.exit(1);
  }
}

if (require.main === module) {
  runTests();
}

module.exports = runTests;
