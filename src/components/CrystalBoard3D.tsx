import React, { useEffect, useRef } from 'react';
import {
  BoardVisualState,
  CameraPreset,
  CrystalChessScene,
} from '../scene/CrystalChessScene';

interface CrystalBoard3DProps {
  visualState: BoardVisualState;
  cameraPreset: CameraPreset;
  cameraTrigger: number;
  onSquareClick: (square: string) => void;
}

export const CrystalBoard3D: React.FC<CrystalBoard3DProps> = ({
  visualState,
  cameraPreset,
  cameraTrigger,
  onSquareClick,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sceneRef = useRef<CrystalChessScene | null>(null);
  const onClickRef = useRef(onSquareClick);
  onClickRef.current = onSquareClick;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const scene = new CrystalChessScene(el, (sq) => onClickRef.current(sq));
    sceneRef.current = scene;

    return () => {
      scene.dispose();
      sceneRef.current = null;
    };
  }, []);

  useEffect(() => {
    sceneRef.current?.syncState(visualState);
  }, [visualState]);

  useEffect(() => {
    sceneRef.current?.setCameraPreset(cameraPreset);
  }, [cameraPreset, cameraTrigger]);

  return <div ref={containerRef} className="canvas-mount" />;
};
