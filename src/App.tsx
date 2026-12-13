// import { useState } from 'react';
import './App.css';
import * as Tone from 'tone'; // Libray Used to play a tone to the user
// UI modules
import {
  Button
} from '@mui/material';

function App() {
  // Function used to play a note back to the user
  //
  // @param note - The pitch of the note. Can either be a frequency (ex: 440) or note name (ex: A4)
  // @param duration - How long the note is played for (in seconds)
  async function playNote(note: string | number, duration: number){
    // Validate a note that was passed in as a string
    if (typeof note === "string") {
      // Make sure the string is the correct length
      if (note.length < 2 || note.length > 3) {
        console.error("Invalid String Length");
        return;
      }
      // Make sure the note passed in is a valid note
      if (!["A", "B", "C", "D", "E", "F", "G"].includes(note.charAt(0))) {
        console.error("Invalid note")
        return;
      }
      // Make sure the pitch value is a valid number
      try {
        let n = Number(note.substring(1));
        if(n > 7 || n === 0) {
          console.error("Pitch is too high/low");
          return;
        }
      } catch (error: unknown){
        console.error("Invalid pitch provided");
      }
    }
    // If the note was passed as a frequency, make sure it is a positive, non-zero value
    if(typeof note === "number") {
      if (note <= 0) {
        console.error("Invalid frequency");
        return;
      }
    }
    // Make sure the note's duration is greater than 0
    if(duration <= 0) {
      console.error("Invalid note duration");
      return;
    }

    // Browsers require user interaction before starting audio
    await Tone.start();

    // Create a synth and connect it to the main output (speakers)
    const synth = new Tone.Synth().toDestination();

    // Play the note ('8n' = eighth note, or pass seconds like 0.5)
    synth.triggerAttackRelease(note, duration);
  }

  return (
    <div>
      <Button
          variant="contained"
          style={{
            background: "red",
            height: "50px",
            aspectRatio: "square",
          }}
          onClick={() => { playNote("A4", 1)}}
        >
          A4
        </Button>
        <Button
          variant="contained"
          style={{
            background: "red",
            height: "50px",
            aspectRatio: "square",
          }}
          onClick={() => { playNote("B5", 1)}}
        >
          B4
        </Button>
    </div>
  )
}

export default App
