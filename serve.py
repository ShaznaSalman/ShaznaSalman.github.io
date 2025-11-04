"""Local preview: python serve.py  ->  http://localhost:5173
Tells the browser never to reuse old files, so a normal refresh shows your latest changes."""
import os
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer


class Handler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


os.chdir(os.path.dirname(os.path.abspath(__file__)))
ThreadingHTTPServer(("127.0.0.1", 5173), Handler).serve_forever()
