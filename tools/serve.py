# 本機預覽：python3 tools/serve.py（檔案很多，連線佇列要加大；不快取）
import http.server, os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
class H(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store'); super().end_headers()
    def log_message(self, *a): pass
class S(http.server.ThreadingHTTPServer):
    request_queue_size = 256
S(('127.0.0.1', 8765), H).serve_forever()
