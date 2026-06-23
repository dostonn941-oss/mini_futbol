import http.server
import socketserver
import socket

PORT = 8000

def get_ip():
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        # doesn't even have to be reachable
        s.connect(('10.255.255.255', 1))
        IP = s.getsockname()[0]
    except Exception:
        IP = '127.0.0.1'
    finally:
        s.close()
    return IP

Handler = http.server.SimpleHTTPRequestHandler

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    ip_addr = get_ip()
    print("\n" + "="*50)
    print("Telefon yoki boshqa qurilmadan o'yinga kirish uchun:")
    print("Telefondagi brauzerga (masalan, Chrome yoki Safari) quyidagi manzilni kiriting:")
    print(f"http://{ip_addr}:{PORT}")
    print("="*50 + "\n")
    print("(Server ishlamoqda. To'xtatish uchun bu oynani yopishingiz yoki Ctrl+C bosishingiz mumkin)")
    httpd.serve_forever()
