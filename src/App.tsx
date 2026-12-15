// import { useState } from 'react';
import { useEffect } from 'react';
import './App.css';
import * as Tone from 'tone'; // Library Used to play a tone to the user

// UI modules
import {
  Button
} from '@mui/material';

function App() {
  // List of all notes that can be played
  let valid_notes: string[] = [];

  // Function used to generate a list of all valid notes in a certain range
  function generateValidNotes(min: number, max:number) {
    if (!Number.isInteger(min) || !Number.isInteger(max)) {
      console.error("Invalid range");
      return;
    }

    const base_notes = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];

    while (min <= max) {
      // TODO: Add note generation based on key signature.
      //
      // Depending on the key we have to generate a different list of notes
      // This is going to be pretty complicated, so for now the base case is to
      // just have the notes be relative to C major.

      for (const note of base_notes) {
        // valid_notes.push(note + 'b' + min.toString());

        valid_notes.push(note + min.toString());
        // E# gets skipped in C major b/c it's the same as F
        // Same applies to B# b/c it's the same as C
        if (note === "E" || note === "B") { continue; }
        else { valid_notes.push(note + '#' + min.toString()); }
      }
      min++;
    }
  }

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

    // Play the note
    await Tone.start();
    const synth = new Tone.Synth().toDestination();
    synth.triggerAttackRelease(note, duration);
  }

  // Helper function used to select a random index from a list
  function selectRandom(list: Array<string>): string | null {
    // Output an error if the list is empty
    if(list.length === 0) {
      console.error("Empty list passed as parameter");
      return null;
    }
    let rand = Math.trunc((Math.random() * list.length));
    return list[rand];
  }

  // Function used to create the individual note buttons
  function buttonFactory() {
    generateValidNotes(3,6)

    let elements = [];
    for (let note of valid_notes) {
      elements.push(
        <Button
          variant="contained"
          style={{
            background: "red",
            height: "50px",
            aspectRatio: "square",
          }}
          onClick={() => { playNote(note, 1)}}
        >
          {note}
        </Button>
      );
    }
    return elements;
  }

  return (
    <div>
      {/* Create multiple buttons for each of the notes */}
      <div>
        {buttonFactory()}
      </div>
      <Button
        variant="contained"
        style={{
          background: "red",
          height: "50px",
          aspectRatio: "square",
        }}
        onClick={() => {
          let note = selectRandom(valid_notes);
          if (note !== null) { playNote(note, 1); }
        }}
      >
        Play Note
      </Button>
    </div>
  )
}

export default App
