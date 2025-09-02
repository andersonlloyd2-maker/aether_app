
import cv2

def start_vision_loop():
    cam = cv2.VideoCapture(0)
    if not cam.isOpened():
        print("Webcam not available.")
        return
    print("[Vision] Aether Eye Online. Press Q to quit.")
    while True:
        ret, frame = cam.read()
        if not ret:
            break
        cv2.imshow("Aether Vision", frame)
        if cv2.waitKey(1) & 0xFF == ord('q'):
            break
    cam.release()
    cv2.destroyAllWindows()
