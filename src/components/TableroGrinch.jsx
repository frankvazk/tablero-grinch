import React, { useState } from 'react'
import './TableroGrinch.css'

const PARTICIPANTES = ['Paco', 'Tania', 'Rodro', 'Joha', 'Pablo', 'Eli', 'Cituk', 'Novia', 'Pillo']
const JUEGOS = ['Juego 1', 'Juego 2', 'Juego 3', 'Juego 4', 'Juego 5', 'Juego 6']

function TableroGrinch() {
  const [ganadores, setGanadores] = useState({})
  const [modalImagen, setModalImagen] = useState(null)

  const toggleGanador = (participante, juego) => {
    const key = `${participante}-${juego}`
    setGanadores(prev => {
      const nuevo = { ...prev }
      if (nuevo[key]) {
        delete nuevo[key]
      } else {
        nuevo[key] = true
      }
      return nuevo
    })
  }

  const contarVictorias = (participante) => {
    return JUEGOS.filter(juego => ganadores[`${participante}-${juego}`]).length
  }

  const obtenerGanador = () => {
    const victorias = PARTICIPANTES.map(p => ({
      nombre: p,
      victorias: contarVictorias(p)
    }))
    const maxVictorias = Math.max(...victorias.map(v => v.victorias))
    return victorias.filter(v => v.victorias === maxVictorias && v.victorias > 0)
  }

  const ganadoresActuales = obtenerGanador()

  return (
    <div className="tablero-container">
      <div className="tablero">
        <div className="tablero-content">
          {/* Fila de encabezados */}
          <div className="fila encabezado">
            <div className="celda encabezado-celda nombre-header">
              <span className="header-icon">👤</span>
              <span>Nombre</span>
            </div>
            {JUEGOS.map((juego, idx) => (
              <div key={idx} className="celda encabezado-celda">
                <span className="header-icon">🎮</span>
                <span>{juego}</span>
              </div>
            ))}
          </div>

          {/* Filas de participantes */}
          {PARTICIPANTES.map((participante, filaIdx) => {
            const victorias = contarVictorias(participante)
            const esGanador = ganadoresActuales.some(g => g.nombre === participante)
            
            return (
              <div key={participante} className={`fila ${esGanador ? 'fila-ganadora' : ''}`}>
                <div className={`celda nombre-celda ${participante === 'Paco' ? 'nombre-celda-paco' : ''} ${participante === 'Rodro' ? 'nombre-celda-rodro' : ''} ${participante === 'Tania' ? 'nombre-celda-tania' : ''} ${participante === 'Pablo' ? 'nombre-celda-pablo' : ''} ${participante === 'Joha' ? 'nombre-celda-joha' : ''} ${participante === 'Eli' ? 'nombre-celda-eli' : ''} ${participante === 'Pillo' ? 'nombre-celda-pillo' : ''} ${participante === 'Cituk' ? 'nombre-celda-cituk' : ''} ${participante === 'Novia' ? 'nombre-celda-novia' : ''}`}>
                  {participante === 'Paco' ? (
                    <img 
                      src="/assets/img/paco-meme.png" 
                      alt="Paco" 
                      className="paco-imagen-nombre imagen-clickeable"
                      onClick={(e) => {
                        e.stopPropagation()
                        setModalImagen('/assets/img/paco-meme.png')
                      }}
                    />
                  ) : participante === 'Rodro' ? (
                    <img 
                      src="/assets/img/rodro-meme.png" 
                      alt="Rodro" 
                      className="rodro-imagen-nombre imagen-clickeable"
                      onClick={(e) => {
                        e.stopPropagation()
                        setModalImagen('/assets/img/rodro-meme.png')
                      }}
                    />
                  ) : participante === 'Tania' ? (
                    <img 
                      src="/assets/img/tania-sticker.png" 
                      alt="Tania" 
                      className="tania-imagen-nombre imagen-clickeable"
                      onClick={(e) => {
                        e.stopPropagation()
                        setModalImagen('/assets/img/tania-sticker.png')
                      }}
                    />
                  ) : participante === 'Pablo' ? (
                    <img 
                      src="/assets/img/pablo-sticker.png" 
                      alt="Pablo" 
                      className="pablo-imagen-nombre imagen-clickeable"
                      onClick={(e) => {
                        e.stopPropagation()
                        setModalImagen('/assets/img/pablo-sticker.png')
                      }}
                    />
                  ) : participante === 'Joha' ? (
                    <img 
                      src="/assets/img/joha-sticker.png" 
                      alt="Joha" 
                      className="joha-imagen-nombre imagen-clickeable"
                      onClick={(e) => {
                        e.stopPropagation()
                        setModalImagen('/assets/img/joha-sticker.png')
                      }}
                    />
                  ) : participante === 'Eli' ? (
                    <img 
                      src="/assets/img/eli-sticker.png" 
                      alt="Eli" 
                      className="eli-imagen-nombre imagen-clickeable"
                      onClick={(e) => {
                        e.stopPropagation()
                        setModalImagen('/assets/img/eli-sticker.png')
                      }}
                    />
                  ) : participante === 'Pillo' ? (
                    <img 
                      src="/assets/img/pillo-sticker.png" 
                      alt="Pillo" 
                      className="pillo-imagen-nombre imagen-clickeable"
                      onClick={(e) => {
                        e.stopPropagation()
                        setModalImagen('/assets/img/pillo-sticker.png')
                      }}
                    />
                  ) : participante === 'Cituk' ? (
                    <img 
                      src="/assets/img/cituk-sticker.png" 
                      alt="Cituk" 
                      className="cituk-imagen-nombre imagen-clickeable"
                      onClick={(e) => {
                        e.stopPropagation()
                        setModalImagen('/assets/img/cituk-sticker.png')
                      }}
                    />
                  ) : participante === 'Novia' ? (
                    <img 
                      src="/assets/img/novia-sticker.png" 
                      alt="Novia" 
                      className="novia-imagen-nombre imagen-clickeable"
                      onClick={(e) => {
                        e.stopPropagation()
                        setModalImagen('/assets/img/novia-sticker.png')
                      }}
                    />
                  ) : (
                    <span className="nombre-participante">{participante}</span>
                  )}
                  <span className="contador-victorias">{victorias} 🏆</span>
                </div>
                {JUEGOS.map((juego, juegoIdx) => {
                  const key = `${participante}-${juego}`
                  const esGanadorJuego = ganadores[key]
                  
                  return (
                    <div
                      key={juegoIdx}
                      className={`celda juego-celda ${esGanadorJuego ? 'ganada' : ''}`}
                      onClick={() => toggleGanador(participante, juego)}
                      title={`Click para ${esGanadorJuego ? 'quitar' : 'marcar'} victoria`}
                    >
                      {esGanadorJuego && (
                        participante === 'Paco' ? (
                          <img 
                            src="/assets/img/paco-meme.png" 
                            alt="Paco ganó" 
                            className="paco-imagen-ganada"
                          />
                        ) : participante === 'Rodro' ? (
                          <img 
                            src="/assets/img/rodro-meme.png" 
                            alt="Rodro ganó" 
                            className="rodro-imagen-ganada"
                          />
                        ) : participante === 'Tania' ? (
                          <img 
                            src="/assets/img/tania-sticker.png" 
                            alt="Tania ganó" 
                            className="tania-imagen-ganada"
                          />
                        ) : participante === 'Pablo' ? (
                          <img 
                            src="/assets/img/pablo-sticker.png" 
                            alt="Pablo ganó" 
                            className="pablo-imagen-ganada"
                          />
                        ) : participante === 'Joha' ? (
                          <img 
                            src="/assets/img/joha-sticker.png" 
                            alt="Joha ganó" 
                            className="joha-imagen-ganada"
                          />
                        ) : participante === 'Eli' ? (
                          <img 
                            src="/assets/img/eli-sticker.png" 
                            alt="Eli ganó" 
                            className="eli-imagen-ganada"
                          />
                        ) : participante === 'Pillo' ? (
                          <img 
                            src="/assets/img/pillo-sticker.png" 
                            alt="Pillo ganó" 
                            className="pillo-imagen-ganada"
                          />
                        ) : participante === 'Cituk' ? (
                          <img 
                            src="/assets/img/cituk-sticker.png" 
                            alt="Cituk ganó" 
                            className="cituk-imagen-ganada"
                          />
                        ) : participante === 'Novia' ? (
                          <img 
                            src="/assets/img/novia-sticker.png" 
                            alt="Novia ganó" 
                            className="novia-imagen-ganada"
                          />
                        ) : (
                          <span className="checkmark">✓</span>
                        )
                      )}
                    </div>
                  )
                })}
              </div>
            )
          })}
        </div>
      </div>

      {/* Modal de imagen */}
      {modalImagen && (
        <div 
          className="modal-imagen-overlay"
          onClick={() => setModalImagen(null)}
        >
          <div 
            className="modal-imagen-contenido"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              className="modal-imagen-cerrar"
              onClick={() => setModalImagen(null)}
            >
              ×
            </button>
            <img 
              src={modalImagen} 
              alt="Imagen ampliada" 
              className="modal-imagen"
            />
          </div>
        </div>
      )}

      {/* Panel de ganador */}
      <div className="panel-ganador">
        {ganadoresActuales.length > 0 ? (
          <>
            <h2 className="titulo-ganador">
              {ganadoresActuales.length === 1 
                ? `🏆 ¡${ganadoresActuales[0].nombre} es el ganador! 🏆`
                : `🏆 ¡Empate entre: ${ganadoresActuales.map(g => g.nombre).join(', ')}! 🏆`
              }
            </h2>
            <p className="subtitulo-ganador">
              Con {ganadoresActuales[0].victorias} {ganadoresActuales[0].victorias === 1 ? 'juego ganado' : 'juegos ganados'}
            </p>
          </>
        ) : (
          <>
            <h2 className="titulo-ganador">🏆 Tablero de Juegos 🏆</h2>
            <p className="subtitulo-ganador">Marca las victorias haciendo click en las celdas</p>
          </>
        )}
      </div>
    </div>
  )
}

export default TableroGrinch

