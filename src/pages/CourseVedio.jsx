import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import "./Stylings.css";

const CourseVedio = () => {
  const { courseId, lessonId } = useParams();
  const videoRef = useRef(null);

  const [lesson, setLesson] = useState(null);
  const [noteText, setNoteText] = useState("");
  const [notes, setNotes] = useState([]);

  const progressKey = `progress-${courseId}-${lessonId}`;
  const notesKey = `notes-${courseId}-${lessonId}`;

  useEffect(() => {
    fetch(`/api/course_${courseId}.json`)
      .then((res) => res.json())
      .then((data) => {
        const found = data.lessons.find(
          (l) => l.id === Number(lessonId)
        );
        setLesson(found);
      });
  }, [courseId, lessonId]);

  useEffect(() => {
    if (!videoRef.current) return;

    const saved = localStorage.getItem(progressKey);
    if (saved) {
      videoRef.current.currentTime = Number(saved);
    }
  }, [lesson]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (videoRef.current) {
        localStorage.setItem(
          progressKey,
          videoRef.current.currentTime
        );
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [lesson]);

  useEffect(() => {
    const savedNotes = localStorage.getItem(notesKey);
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    }
  }, [lessonId]);

  const addNote = () => {
    if (!noteText.trim()) return;

    const newNote = {
      time: Math.floor(videoRef.current.currentTime),
      text: noteText,
    };

    const updated = [...notes, newNote];
    setNotes(updated);
    localStorage.setItem(notesKey, JSON.stringify(updated));
    setNoteText("");
  };

  useEffect(() => {
    const togglePlay = () => {
      videoRef.current.paused
        ? videoRef.current.play()
        : videoRef.current.pause();
    };

    const toggleMute = () => {
      videoRef.current.muted = !videoRef.current.muted;
    };

    const handleKey = (e) => {
      if (e.code === "Space") {
        e.preventDefault();
        togglePlay();
      }
      if (e.key === "m") {
        toggleMute();
      }
    };

    window.videoPlayer = {
      togglePlay,
      toggleMute,
      isPlaying: () => !videoRef.current.paused,
      isMuted: () => videoRef.current.muted,
    };

    window.getInitialPlaybackTime = () =>
      Number(localStorage.getItem(progressKey)) || 0;

    window.addEventListener("keydown", handleKey);

    return () => {
      delete window.videoPlayer;
      delete window.getInitialPlaybackTime;
      window.removeEventListener("keydown", handleKey);
    };
  }, [lesson]);

  if (!lesson) return <div>Loading...</div>;

  return (
    <div className="parent" data-testid="video-player-page">
      <h3>{lesson.title}</h3>

      <div data-testid="video-player-container">
        <video
          ref={videoRef}
          src={lesson.video_url}
          controls
          width="700"
        />
      </div>

      <input
        data-testid="note-input"
        value={noteText}
        onChange={(e) => setNoteText(e.target.value)}
        placeholder="Add note"
      />

      <button
        data-testid="add-note-button"
        onClick={addNote}
      >
        Add Note
      </button>

      <ul data-testid="notes-list">
        {notes.map((note, i) => (
          <li key={i}>
            {note.time}s - {note.text}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CourseVedio;
