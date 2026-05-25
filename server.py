import functools
import http.server
import socketserver

DIRECTORY = "/Users/meherroop/Documents/aqqrue/aqqrue-studio"
PORT = 4173

Handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=DIRECTORY)

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    httpd.serve_forever()
