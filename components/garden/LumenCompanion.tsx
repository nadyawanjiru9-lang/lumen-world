 
"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Billboard, Float, Text } from "@react-three/drei";

const messages = [
  "Hiii! I was waiting for you. Welcome to your little universe.",
  "You know what? Even the darkest nights have stars.",
  "Take your time. There is no rush here.",
  "Some beautiful things are worth finding your way back to.",
  "I'm very small, but I brought you a very big hug.",
  "You deserve all the gentle things this universe has to offer.",
  "Remember, little steps still take you somewhere beautiful.",
];

const littleThoughts = [
  "I think the stars are especially pretty tonight.",
  "I hope something makes you smile today.",
  "You know, you're doing better than you think.",
  "I'll keep a little light on for you.",
];

type Props = {
  position?: [number, number, number];
  scale?: number;
};

export default function LumenCompanion({
  position = [0, 0, 0],
  scale = 1,
}: Props) {
  const character = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const rightArm = useRef<THREE.Group>(null);

  const leftEye = useRef<THREE.Mesh>(null);
  const rightEye = useRef<THREE.Mesh>(null);

  const baseY = useRef(position[1]);
  const elapsedTime = useRef(0);
  const waveStart = useRef(-10);

  const hasInteracted = useRef(false);
  const speakingRef = useRef(false);
  const messageIndex = useRef(0);
  const thoughtIndex = useRef(0);

  const [message, setMessage] = useState("Hiiii Shubabu ❤️");
  const [speaking, setSpeaking] = useState(false);

  const tailCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.05, 0.15, -0.25),
        new THREE.Vector3(0.35, 0.05, -0.45),
        new THREE.Vector3(0.58, 0.2, -0.55),
        new THREE.Vector3(0.68, 0.42, -0.5),
      ]),
    []
  );

  const speakMessage = useCallback((words: string) => {
    setMessage(words);

    if (
      typeof window === "undefined" ||
      !("speechSynthesis" in window)
    ) {
      return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(words);
    speech.lang = "en-US";
    speech.rate = 0.88;
    speech.pitch = 1.12;
    speech.volume = 1;

    const voices = window.speechSynthesis.getVoices();

    const gentleVoice = voices.find((voice) =>
      /female|samantha|aria|jenny|zira|susan|google us english/i.test(
        voice.name
      )
    );

    if (gentleVoice) {
      speech.voice = gentleVoice;
    }

    speech.onstart = () => {
      speakingRef.current = true;
      setSpeaking(true);
    };

    speech.onend = () => {
      speakingRef.current = false;
      setSpeaking(false);
    };

    speech.onerror = () => {
      speakingRef.current = false;
      setSpeaking(false);
    };

    window.speechSynthesis.speak(speech);
  }, []);

  const talk = () => {
    hasInteracted.current = true;

    // Start a new wave whenever he is clicked.
    waveStart.current = elapsedTime.current;

    const nextMessage =
      messages[messageIndex.current % messages.length];

    messageIndex.current += 1;

    speakMessage(nextMessage);
  };

  // Occasional little thoughts after the first interaction.
  useEffect(() => {
    const interval = window.setInterval(() => {
      if (!hasInteracted.current || speakingRef.current) return;

      const thought =
        littleThoughts[thoughtIndex.current % littleThoughts.length];

      thoughtIndex.current += 1;
      speakMessage(thought);
    }, 35000);

    return () => window.clearInterval(interval);
  }, [speakMessage]);

  // Animations.
  useFrame(({ clock }) => {
    const time = clock.elapsedTime;
    elapsedTime.current = time;

    // Gentle floating body movement.
    if (character.current) {
      character.current.position.y =
        baseY.current + Math.sin(time * 1.4) * 0.025;

      character.current.rotation.y = Math.sin(time * 0.55) * 0.08;
    }

    // Gentle head movement.
    if (head.current) {
      head.current.rotation.y = Math.sin(time * 0.8) * 0.045;
    }

    // Blinking.
    const blink = Math.pow(
      Math.max(0, Math.sin(time * 1.7)),
      28
    );

    if (leftEye.current) {
      leftEye.current.scale.y = 0.14 * (1 - blink * 0.85);
    }

    if (rightEye.current) {
      rightEye.current.scale.y = 0.14 * (1 - blink * 0.85);
    }

    // Right arm waving animation.
    if (rightArm.current) {
      const progress = (time - waveStart.current) / 1.8;

      if (progress >= 0 && progress <= 1) {
        const envelope = Math.sin(progress * Math.PI);

        const waving =
          -0.95 * envelope +
          Math.sin(progress * Math.PI * 6) * 0.3 * envelope;

        rightArm.current.rotation.z = waving;
      } else {
        rightArm.current.rotation.z = 0;
      }
    }
  });

  return (
    <Float speed={1.3} rotationIntensity={0.035} floatIntensity={0.08}>
      <group
        ref={character}
        position={position}
        scale={scale}
        onClick={(event) => {
          event.stopPropagation();
          talk();
        }}
      >
        {/* Tail */}
        <mesh>
          <tubeGeometry args={[tailCurve, 32, 0.045, 8, false]} />
          <meshStandardMaterial color="#244b80" roughness={0.55} />
        </mesh>

        {/* Body */}
        <mesh position={[0, 0.55, 0]}>
          <sphereGeometry args={[0.55, 40, 40]} />
          <meshStandardMaterial color="#24558b" roughness={0.58} />
        </mesh>

        {/* Belly */}
        <mesh position={[0, 0.48, 0.43]} scale={[0.36, 0.34, 0.13]}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial color="#7395b6" roughness={0.8} />
        </mesh>

        {/* Head */}
        <group ref={head} position={[0, 1.25, 0]}>
          <mesh>
            <sphereGeometry args={[0.57, 48, 48]} />
            <meshStandardMaterial color="#32669b" roughness={0.5} />
          </mesh>

          {/* Left ear */}
          <group position={[-0.52, 0.28, 0]}>
            <mesh rotation={[0, 0, -0.45]} scale={[0.55, 1.05, 0.18]}>
              <sphereGeometry args={[0.48, 32, 32]} />
              <meshStandardMaterial color="#24558b" roughness={0.55} />
            </mesh>

            <mesh
              position={[0, 0, 0.075]}
              rotation={[0, 0, -0.45]}
              scale={[0.34, 0.78, 0.1]}
            >
              <sphereGeometry args={[0.48, 32, 32]} />
              <meshStandardMaterial color="#a18dbd" roughness={0.65} />
            </mesh>
          </group>

          {/* Right ear */}
          <group position={[0.52, 0.28, 0]}>
            <mesh rotation={[0, 0, 0.45]} scale={[0.55, 1.05, 0.18]}>
              <sphereGeometry args={[0.48, 32, 32]} />
              <meshStandardMaterial color="#24558b" roughness={0.55} />
            </mesh>

            <mesh
              position={[0, 0, 0.075]}
              rotation={[0, 0, 0.45]}
              scale={[0.34, 0.78, 0.1]}
            >
              <sphereGeometry args={[0.48, 32, 32]} />
              <meshStandardMaterial color="#a18dbd" roughness={0.65} />
            </mesh>
          </group>

          {/* Eyes */}
          <mesh
            ref={leftEye}
            position={[-0.22, 0.03, 0.49]}
            scale={[0.105, 0.14, 0.055]}
          >
            <sphereGeometry args={[1, 32, 32]} />
            <meshStandardMaterial color="#080b18" roughness={0.15} />
          </mesh>

          <mesh
            ref={rightEye}
            position={[0.22, 0.03, 0.49]}
            scale={[0.105, 0.14, 0.055]}
          >
            <sphereGeometry args={[1, 32, 32]} />
            <meshStandardMaterial color="#080b18" roughness={0.15} />
          </mesh>

          {/* Eye highlights */}
          <mesh
            position={[-0.245, 0.08, 0.54]}
            scale={[0.025, 0.03, 0.015]}
          >
            <sphereGeometry args={[1, 16, 16]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>

          <mesh
            position={[0.195, 0.08, 0.54]}
            scale={[0.025, 0.03, 0.015]}
          >
            <sphereGeometry args={[1, 16, 16]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>

          {/* Muzzle */}
          <mesh
            position={[0, -0.17, 0.48]}
            scale={[0.25, 0.16, 0.13]}
          >
            <sphereGeometry args={[1, 32, 32]} />
            <meshStandardMaterial color="#9bb0c5" roughness={0.8} />
          </mesh>

          {/* Nose */}
          <mesh
            position={[0, -0.12, 0.6]}
            scale={[0.065, 0.045, 0.035]}
          >
            <sphereGeometry args={[1, 24, 24]} />
            <meshStandardMaterial color="#171b35" roughness={0.4} />
          </mesh>

          {/* Smile */}
          <mesh
            position={[0, -0.245, 0.59]}
            rotation={[0, 0, Math.PI]}
          >
            <torusGeometry args={[0.075, 0.009, 8, 24, Math.PI]} />
            <meshStandardMaterial color="#171b35" />
          </mesh>
        </group>

        {/* Left arm */}
        <mesh
          position={[-0.49, 0.55, 0.12]}
          rotation={[0, 0, -0.5]}
          scale={[0.17, 0.32, 0.18]}
        >
          <sphereGeometry args={[1, 24, 24]} />
          <meshStandardMaterial color="#32669b" roughness={0.6} />
        </mesh>

        {/* Right arm - animated waving arm */}
        <group ref={rightArm} position={[0.42, 0.78, 0.12]}>
          <mesh
            position={[0.07, -0.23, 0]}
            rotation={[0, 0, 0.5]}
            scale={[0.17, 0.32, 0.18]}
          >
            <sphereGeometry args={[1, 24, 24]} />
            <meshStandardMaterial color="#32669b" roughness={0.6} />
          </mesh>
        </group>

        {/* Feet */}
        <mesh position={[-0.28, 0.12, 0.1]} scale={[0.24, 0.15, 0.28]}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshStandardMaterial color="#244b80" roughness={0.65} />
        </mesh>

        <mesh position={[0.28, 0.12, 0.1]} scale={[0.24, 0.15, 0.28]}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshStandardMaterial color="#244b80" roughness={0.65} />
        </mesh>

        {/* Tiny lily accessory */}
        <group position={[0.35, 1.72, 0.25]} scale={0.13}>
          {Array.from({ length: 5 }).map((_, index) => (
            <mesh
              key={index}
              rotation={[0, (index * Math.PI * 2) / 5, 0]}
            >
              <sphereGeometry args={[0.32, 16, 16]} />
              <meshStandardMaterial color="#eeeae5" roughness={0.55} />
            </mesh>
          ))}

          <mesh>
            <sphereGeometry args={[0.13, 16, 16]} />
            <meshStandardMaterial color="#c9aa78" />
          </mesh>
        </group>

        {/* Message bubble */}
        <Billboard position={[0, 2.35, 0]}>
          <mesh position={[0, -0.08, -0.02]}>
            <planeGeometry args={[2.8, 0.85]} />
            <meshBasicMaterial
              color="#0f1226"
              transparent
              opacity={0.9}
            />
          </mesh>

          <Text
            position={[0, 0.22, 0]}
            fontSize={0.09}
            color="#aaa0c9"
            anchorX="center"
            anchorY="middle"
            letterSpacing={0.12}
          >
            YOUR LITTLE FRIEND
          </Text>

          <Text
            position={[0, -0.02, 0]}
            fontSize={0.105}
            color="#eeeaf4"
            anchorX="center"
            anchorY="middle"
            textAlign="center"
            maxWidth={2.45}
          >
            {message}
          </Text>

          <Text
            position={[0, -0.32, 0]}
            fontSize={0.065}
            color="#aaa0c9"
            anchorX="center"
            anchorY="middle"
            letterSpacing={0.08}
          >
            {speaking ? "SPEAKING TO YOU..." : "CLICK ME TO TALK"}
          </Text>
        </Billboard>
      </group>
    </Float>
  );
}
