"""Giọng đọc cho từng nhân vật trong bài nghe. Trong cùng một bài, hai người nói phải khác giọng."""
F1, F2, M1, M2 = "bf_emma", "bf_isabella", "bm_george", "bm_fable"
CAST = {
    "Maya": F2, "Tom": M1, "Linda": F1, "Bob": M2, "Woman": F1, "Man": M1,
    "Host": M1, "Emma": F2, "Mrs Bell": F1, "Officer": M1, "Anna": F2, "Guide": M2, "Nurse": F1, "David": M2,
    "Peter": M1, "Kate": F2, "Girl": F2, "Mr Grant": M1, "Manager": M2, "Susan": F2, "Lucy": F1, "Mark": M1,
    "Helper": M2, "Nina": F2, "Dad": M1, "Jenny": F2, "Presenter": F1, "Helen": F1, "Ben": M2, "Clerk": M1, "Laura": F2,
}
def voice_of(n, i, who): return CAST[who]
