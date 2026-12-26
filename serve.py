#!/usr/bin/env python3
"""Startet Strata lokal: python3 serve.py [port]"""
import os
import sys
import threading
import webbrowser
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


class Handler(SimpleHTTPRequestHandler):
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map, ".md": "text/markdown; charset=utf-8", ".webp": "image/webp"}

    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")  # Änderungen an content/ sind nach F5 sichtbar
        super().end_headers()

    def log_message(self, *args):
        pass


os.chdir(Path(__file__).parent)  # der Ordner darf auch bei laufendem Server umbenannt werden
port = int(sys.argv[1]) if len(sys.argv) > 1 else 8090
url = f"http://localhost:{port}"
try:
    server = ThreadingHTTPServer(("127.0.0.1", port), partial(Handler, directory="."))
except OSError as error:
    sys.exit(f"Port {port} ist nicht frei ({error.strerror}). Anderer Port: python3 serve.py {port + 1}")
print(f"{url}  (Strg+C beendet)")
threading.Timer(0.3, webbrowser.open, [url]).start()
try:
    server.serve_forever()
except KeyboardInterrupt:
    print()
