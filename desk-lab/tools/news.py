"""The library's /news as a test asks it to be: news.py <port> ; one message that rings, and says each time it was asked."""
import http.server, json, sys, time
MSG = {'id': 990001, 'title': 'رسالة تجربة من مكتبة خزانة', 'body': 'هكذا يظهر الإشعار في Windows.', 'important': True}
UP = {'id': 990002, 'title': 'إصدار جديد', 'body': 'لا يُقال لنسخة المتجر.', 'important': True, 'action': {'kind': 'link', 'value': 'https://khizanalibrary.org/download'}}
class H(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        b = json.dumps({'news': [UP, MSG], 'upcoming': []}).encode()
        self.send_response(200); self.send_header('Content-Length', str(len(b))); self.end_headers(); self.wfile.write(b)
        print(time.strftime('%H:%M:%S'), 'asked by', self.headers.get('User-Agent'), flush=True)
    def log_message(self, *a): pass
http.server.HTTPServer(('127.0.0.1', int(sys.argv[1])), H).serve_forever()
