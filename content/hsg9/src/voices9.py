"""Giọng đọc cho từng nhân vật trong bài nghe. Trong cùng một bài, hai người nói phải khác giọng."""
F1, F2, M1, M2 = "bf_emma", "bf_isabella", "bm_george", "bm_fable"
CAST = {
    "Maya": F2, "Tom": M1, "Linda": F1, "Bob": M2, "Woman": F1, "Man": M1,
    "Host": M1, "Emma": F2, "Mrs Bell": F1, "Officer": M1, "Anna": F2, "Guide": M2, "Nurse": F1, "David": M2,
    "Peter": M1, "Kate": F2, "Girl": F2, "Mr Grant": M1, "Manager": M2, "Susan": F2, "Lucy": F1, "Mark": M1,
    "Helper": M2, "Nina": F2, "Dad": M1, "Jenny": F2, "Presenter": F1, "Helen": F1, "Ben": M2, "Clerk": M1, "Laura": F2,
    "Olivia": F1, "Paul": M2, "Rosa": F2, "Grace": F1, "Sam": M2, "Waiter": M1, "Clara": F2, "Daniel": M2, "Teacher": M1,
    "Captain": M1, "Baker": F1, "Oliver": M2, "Amy": F2, "Miss Hall": F1, "Ruby": F2, "Leo": M2, "Diana": F1, "Ryan": M2,
    "Organiser": F1, "Ivan": M1, "Mr Cole": M2, "Carol": F1, "Nora": F1, "Martin": M1, "Ella": F2, "Jack": M2, "Mr Shaw": M1, "Lily": F2,
    "Fiona": F1, "Greg": M2, "Assistant": F1, "Philip": M1, "Tina": F2, "Simon": M2,
    "Inspector": M1, "Judith": F1, "Student": F2, "Harry": M2, "Zoe": F2, "Secretary": F1, "Joanna": F2,
    "Kevin": M2, "Martha": F2, "Farmer": M1, "Zara": F2,
    "Alice": F2, "Nick": M2, "Sophie": F2, "Trader": M1, "Rachel": F2,
    "Alan": M1, "Mr Hughes": M1, "Megan": F2,
    "Interviewer": F1, "Mrs Clark": F1, "Mrs Doyle": F2, "Director": F1, "Mr Harding": M1,
}
def voice_of(n, i, who): return CAST[who]
