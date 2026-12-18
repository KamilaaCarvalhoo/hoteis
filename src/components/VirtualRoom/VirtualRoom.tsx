
import { Suspense, useMemo, useRef } from 'react'
import './VirtualRoom.css'

import { Canvas } from '@react-three/fiber'
import {
  useGLTF,
  Environment,
  OrbitControls,
  Html,
} from '@react-three/drei'

import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import * as THREE from 'three'

// ==========================================
// CAMINHOS COMPATÍVEIS COM GITHUB PAGES
// ==========================================

const BASE_URL = import.meta.env.BASE_URL

const MODEL_URL = `${BASE_URL}models/classic-room-optimized.glb`

// ==========================================
// CARREGAMENTO
// ==========================================

function LoadingScreen() {
  return (
    <Html center>
      <div
        style={{
          width: '220px',
          textAlign: 'center',
          color: '#e9dfcf',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            fontFamily: 'serif',
            fontSize: '38px',
            letterSpacing: '8px',
            marginBottom: '18px',
          }}
        >
          ELARA
        </div>

        <div
          style={{
            width: '100%',
            height: '2px',
            background: 'rgba(233,223,207,0.2)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: '45%',
              height: '100%',
              background: '#c49a69',
              animation: 'elara-loading 1.5s infinite ease-in-out',
            }}
          />
        </div>

        <p
          style={{
            fontSize: '9px',
            letterSpacing: '3px',
            marginTop: '15px',
            opacity: 0.75,
          }}
        >
          PREPARING YOUR EXPERIENCE
        </p>

        <style>
          {`
            @keyframes elara-loading {
              0% { transform: translateX(-100%); }
              100% { transform: translateX(230%); }
            }
          `}
        </style>
      </div>
    </Html>
  )
}

// ==========================================
// MODELO 3D DO QUARTO
// ==========================================

function RoomModel() {
  const { scene } = useGLTF(MODEL_URL)

  const model = useMemo(() => {
    // Preserva o modelo original
    const clone = scene.clone(true)

    clone.updateMatrixWorld(true)

    // Calcula dimensões
    const box = new THREE.Box3().setFromObject(clone)

    const size = box.getSize(
      new THREE.Vector3()
    )

    const center = box.getCenter(
      new THREE.Vector3()
    )

    console.log('ELARA — MODELO 3D CARREGADO')

    console.table({
      largura: size.x,
      altura: size.y,
      profundidade: size.z,
      centroX: center.x,
      centroY: center.y,
      centroZ: center.z,
      alturaMinima: box.min.y,
      alturaMaxima: box.max.y,
    })

    // Diagnóstico das malhas
    const objects: {
      name: string
      x: number
      y: number
      z: number
      volume: number
      posX: number
      posY: number
      posZ: number
    }[] = []

    clone.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        const meshBox = new THREE.Box3().setFromObject(object)

        const meshSize = meshBox.getSize(
          new THREE.Vector3()
        )

        const meshCenter = meshBox.getCenter(
          new THREE.Vector3()
        )

        objects.push({
          name: object.name || 'Sem nome',

          x: Number(meshSize.x.toFixed(2)),
          y: Number(meshSize.y.toFixed(2)),
          z: Number(meshSize.z.toFixed(2)),

          volume: Number(
            (
              meshSize.x *
              meshSize.y *
              meshSize.z
            ).toFixed(2)
          ),

          posX: Number(meshCenter.x.toFixed(2)),
          posY: Number(meshCenter.y.toFixed(2)),
          posZ: Number(meshCenter.z.toFixed(2)),
        })

        object.castShadow = true
        object.receiveShadow = true
      }
    })

    console.log('TOTAL DE MALHAS:', objects.length)

    console.log('20 MAIORES MALHAS DO MODELO:')

    console.table(
      [...objects]
        .sort((a, b) => b.volume - a.volume)
        .slice(0, 20)
    )

    // Não altera escala, posição ou geometria
    return clone
  }, [scene])

  return (
    <primitive
      object={model}
      dispose={null}
    />
  )
}

// ==========================================
// EXPERIÊNCIA VIRTUAL ELARA
// ==========================================

export default function VirtualRoom() {
  const controls = useRef<OrbitControlsImpl>(null)

  const container = useRef<HTMLElement>(null)

  // Aproximar
  const zoomIn = () => {
    controls.current?.dollyIn(1.25)
    controls.current?.update()
  }

  // Afastar
  const zoomOut = () => {
    controls.current?.dollyOut(1.25)
    controls.current?.update()
  }

  // Restaurar câmera
  const resetView = () => {
    controls.current?.reset()
  }

  // Tela cheia
  const toggleFullscreen = async () => {
    const element = container.current

    if (!element) return

    try {
      if (!document.fullscreenElement) {
        await element.requestFullscreen()
      } else {
        await document.exitFullscreen()
      }
    } catch (error) {
      console.error(
        'Não foi possível abrir tela cheia:',
        error
      )
    }
  }

  return (
    <main
      className="virtual-room"
      ref={container}
    >

      {/* ==================================
          CENA 3D
      ================================== */}

      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{
          position: [0, 1.6, 4.5],
          fov: 55,
          near: 0.01,
          far: 1000000,
        }}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: 'high-performance',
        }}
        onCreated={({ gl, scene }) => {
          gl.setClearColor('#817565')

          gl.toneMapping = THREE.ACESFilmicToneMapping
          gl.toneMappingExposure = 0.9

          scene.background = new THREE.Color('#817565')

          scene.environmentIntensity = 0.65
        }}
      >

        {/* FUNDO */}
        <color
          attach="background"
          args={['#817565']}
        />

        {/* ILUMINAÇÃO AMBIENTE */}
        <ambientLight intensity={0.65} />

        {/* LUZ HEMISFÉRICA */}
        <hemisphereLight
          args={[
            '#e9dfcf',
            '#514438',
            0.65,
          ]}
        />

        {/* LUZ PRINCIPAL */}
        <directionalLight
          position={[4, 8, 5]}
          intensity={1.0}
          color="#fff0d9"
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-near={0.1}
          shadow-camera-far={100}
          shadow-bias={-0.0001}
        />

        {/* MODELO E AMBIENTE */}
        <Suspense fallback={<LoadingScreen />}>

          <RoomModel />

          <Environment
            preset="apartment"
          />

          {/* CONTROLES DA CÂMERA */}
          <OrbitControls
            ref={controls}
            makeDefault
            enableDamping
            dampingFactor={0.06}
            target={[0, 1.2, 0]}
            minDistance={0.5}
            maxDistance={100000}
            minPolarAngle={0.15}
            maxPolarAngle={Math.PI / 2}
            rotateSpeed={0.65}
            zoomSpeed={0.8}
            panSpeed={0.6}
          />

        </Suspense>
      </Canvas>

      {/* ==================================
          SOBREPOSIÇÃO VISUAL
      ================================== */}

      <div className="virtual-room-overlay" />

      {/* ==================================
          CABEÇALHO
      ================================== */}

      <header className="virtual-room-heading">

        <div className="virtual-room-brand">

          <span className="brand-monogram">
            E
          </span>

          <span className="brand-divider" />

          <span className="brand-label">
            ELARA COLLECTION
          </span>

        </div>

        <div className="virtual-room-title">

          <span className="virtual-eyebrow">
            YOUR PRIVATE EXPERIENCE
          </span>

          <h1>
            Explore your <em>room.</em>
          </h1>

          <p>
            Discover every detail of your accommodation.
          </p>

        </div>

      </header>

      {/* ==================================
          PAINEL INFORMATIVO
      ================================== */}

      <aside className="virtual-room-info">

        <span className="info-label">
          THE EXPERIENCE
        </span>

        <h2>
          A space to
          <br />
          <em>feel at home.</em>
        </h2>

        <div className="info-line" />

        <p>
          Explore the space, discover its details and
          imagine your next stay at ELARA.
        </p>

        <span className="info-caption">
          01 — VIRTUAL ROOM
        </span>

      </aside>

      {/* ==================================
          CONTROLES
      ================================== */}

      <div className="virtual-room-controls">

        <span className="controls-label">
          EXPLORE
        </span>

        <button
          type="button"
          onClick={zoomIn}
          aria-label="Aproximar"
          title="Zoom in"
        >
          +
        </button>

        <button
          type="button"
          onClick={zoomOut}
          aria-label="Afastar"
          title="Zoom out"
        >
          −
        </button>

        <span className="controls-divider" />

        <button
          type="button"
          onClick={resetView}
          aria-label="Restaurar visualização"
          title="Reset view"
        >
          ↺
        </button>

        <button
          type="button"
          onClick={toggleFullscreen}
          aria-label="Tela cheia"
          title="Fullscreen"
        >
          ⛶
        </button>

      </div>

      {/* ==================================
          RODAPÉ
      ================================== */}

      <footer className="virtual-room-footer">

        <div>
          <span className="footer-brand">
            ELARA
          </span>

          <span className="footer-separator">
            /
          </span>

          <span>
            VIRTUAL EXPERIENCE
          </span>
        </div>

        <div className="footer-instruction">

          <span className="mouse-icon">
            ⌖
          </span>

          DRAG TO EXPLORE

          <span className="footer-dot" />

          SCROLL TO ZOOM

        </div>

      </footer>

    </main>
  )
}

// ==========================================
// PRÉ-CARREGAMENTO
// ==========================================

useGLTF.preload(MODEL_URL)
