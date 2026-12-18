import { useState } from 'react';
import { useEffect } from 'react';

import './App.css';
import * as Tone from 'tone'; // Library Used to play a tone to the user

// UI modules
import {
  Button,
  Grid,
  Modal,
  Box,
  Typography
} from '@mui/material';
import type { ReactNode } from 'react';

function App() {
  // List of all notes that can be played
  let valid_notes: string[] = [];

  // Keep track of what note was most recently clicked by the user
  const [userNote, setUserNote] = useState("");

  // Keep track of what the correct note currently is
  const [correctNote, setCorrectNote] = useState("");

  // Keep track of the user's score
  const [score, setScore] = useState(0);

  // Keep track of whether the user has clicked the play button or not
  const [hasBeenPlayed, setHasBeenPlayed] = useState(false);

  // Keep track of whether the game has started or not
  const [gameHasStarted, setGameHasStarted] = useState(false);

  // Keep track of whether the game modal should be displayed
  const [showModal, setModalState] = useState(false);

  // Function used to generate a list of all valid notes in a certain range
  //
  // @param min - The lowest note value
  // @param max - The highest note value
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
  //
  // @param list - The array we want to select a random element from
  // @return string | null
  //    - Returns a string if a non-empty array was passed in
  //    - Returns null if no elements exist in list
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
  //
  // @param min - The lowest note value
  // @param max - The highest note value
  //
  // @return - Returns an array of React Nodes
  function buttonFactory(min: number, max: number): Array<ReactNode> {
    // Populate the list of valid notes
    generateValidNotes(min,max)

    let elements = [];
    for (let note of valid_notes) {
      // Make a note have a black background if it's sharp
      let backgroundColor = note.includes("#") ? "black" : "white";
      let fontColor = note.includes("#") ? "white" : "black";
      elements.push(
        <Grid size={1}>
          <Button
            variant="outlined"
            style={{
              background: backgroundColor,
              color: fontColor,
              borderColor: fontColor,
              height: "100px",
              width: "100px",
              fontSize: "25px",
              fontFamily: "Arial, Helvetica, sans-serif",
              borderRadius: "10px"
            }}
            disabled={!hasBeenPlayed}
            onClick={() => {
              playNote(note, 1);
              setUserNote(note);
              if(note === correctNote) { setScore(score + 100); }
              setModalState(true);
              // If the user doesn't close the modal on their own do so automatically after 1 second.
              setTimeout(() => {
                setHasBeenPlayed(false);
                setModalState(false);
              }, 5000);
            }}
          >
            {note}
          </Button>
        </Grid>
      );
    }
    return elements;
  }

  return (
    !gameHasStarted ?
    ////////////////// BEFORE START OF GAME \\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\

    <div>
      <div className="topOfPage">
        <h1>
          Hello. Welcome to my ear training website. Click on one of the buttons below to start playing a game.
        </h1>
      </div>
      <Button
        variant="contained"
        disabled={hasBeenPlayed}
        style={{
          background: "black",
          height: "50px",
          aspectRatio: "square",
          marginTop: "20px",
          width: "100%",
        }}
        onClick={() => {
          setGameHasStarted(true);
        }}
      >
        Guess The Note
      </Button>
    </div>

    ////////////////// BEFORE START OF GAME \\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\
    :
    ////////////////// AFTER START OF GAME \\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\

    <div>
      {/* Create multiple buttons for each of the notes */}
      <Grid
        container
        spacing={1}
        columns={12}
      >
        {buttonFactory(3, 5)}
      </Grid>
      <Button
        variant="contained"
        disabled={hasBeenPlayed}
        style={{
          background: "black",
          height: "50px",
          aspectRatio: "square",
          marginTop: "20px",
          width: "100%",
        }}
        onClick={() => {
          let note = selectRandom(valid_notes);
          if (note !== null) { playNote(note, 1); }
          if(note !== null) { setCorrectNote(note); }
          setHasBeenPlayed(true);
        }}
      >
        Play Note
      </Button>
      <Button
        variant="contained"
        disabled={hasBeenPlayed}
        style={{
          background: "red",
          height: "50px",
          aspectRatio: "square",
          marginTop: "20px",
          width: "100%",
        }}
        onClick={() => {
          setGameHasStarted(false);
        }}
      >
        End Game
      </Button>
      <Modal
        open={showModal}
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 400,
        }}
        onClick={() => {
          setHasBeenPlayed(false);
          setModalState(false);
        }}
      >
        <Box
          sx={{
            bgcolor: "red",
            height: "100%",
            width: "100%",
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            borderColor: "black",
            border: 2,
          }}
        >
          <Typography>
            Note Played: {userNote} <br />
            Correct Note: {correctNote} <br />
            Current Score: {score}
          </Typography>
        </Box>
      </Modal>
    </div>

    ////////////////// AFTER START OF GAME \\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\
  )
}

export default App