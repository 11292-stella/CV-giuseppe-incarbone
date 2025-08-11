import { Container, Row, Col } from "react-bootstrap"
import "./styles/cv.css"
import "@fortawesome/fontawesome-free/css/all.min.css"
const Cv = function () {
  return (
    <div className="cv-layout">
      <div className="cv-sidebar">
        <img src="/im.png" alt="Foto profilo" className="cv-photo" />
        <h3>Giuseppe Incarbone</h3>
        <p className="d-flex align-items-center justify-content-center">
          <i
            className="fas fa-calendar-alt"
            style={{ fontSize: "18px", color: "#477cb4ff" }}
          ></i>
          <span className="ms-3">05/01/1985</span>
        </p>
        <p className="d-flex align-items-center justify-content-center">
          <i
            className="fas fa-map-marker-alt"
            style={{ fontSize: "18px", color: "#477cb4ff" }}
          ></i>
          <span className="ms-3">Reggello (FI)</span>
        </p>

        <p>
          <a
            href="mailto:stella.marucelli@gmail.com"
            className="contact-link  d-flex align-items-center justify-content-center"
          >
            <i
              className="fas fa-envelope "
              style={{ fontSize: "18px", color: "#477cb4ff" }}
            ></i>
            <span className="ms-3">giuseppe.incarbone@hotmail.com</span>
          </a>
        </p>
        <p>
          <a
            href="tel:+393283588371"
            className="contact-link d-flex align-items-center justify-content-center"
          >
            <i
              className="fas fa-phone-volume"
              style={{ fontSize: "18px", color: "#477cb4ff" }}
            ></i>
            <span className="ms-3">+39 328 358 8371</span>
          </a>
        </p>

        <p>
          <a
            href="https://www.linkedin.com/in/giuseppe-incarbone-670564b6/"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link d-flex align-items-center justify-content-center"
          >
            <i
              className="fab fa-linkedin"
              style={{ fontSize: "18px", color: "#477cb4ff" }}
            ></i>
            <span className="ms-2">LinkedIn</span>
          </a>
        </p>
        {/* ... */}
      </div>

      <div className="cv-content">
        <h2>🎯 Profilo</h2>
        <p>
          Laureato in Scienze Motorie con specializzazione, ho maturato
          esperienza nell’ambito del fitness, della rieducazione motoria e
          dell’allenamento personalizzato. Mi contraddistingue un approccio
          scientifico e umano, orientato al benessere globale della persona.
          Lavoro con passione per aiutare ogni cliente a raggiungere i propri
          obiettivi attraverso programmi su misura e una costante motivazione.
        </p>
        <h2>🎓 Formazione</h2>
        <h4>📍 Diploma Quinquennale in Socio Psico Pedagogico</h4>

        <p>
          <span className="nomi">
            Liceo Socio psico pedagogico Leonardo da Vinci - Niscemi(CL)
          </span>
          <ul>
            <li>Capacità di analisi socio-relazionale</li>
            <li>Conoscenze di base in psicologia e pedagogia</li>
            <li>Comunicazione efficace e ascolto attivo</li>
          </ul>
        </p>
        <h4>📍 Laurea Triennale in Scienze Motorie L-22</h4>

        <p>
          <span className="nomi">
            Università Telematica Pegaso [ 11/11/2015 - 27/09/2023 ] Caltagirone
            (CT)
          </span>
          <ul>
            <li>Conoscenze in anatomia, fisiologia e biomeccanica</li>
            <li>Progettazione e conduzione di attività motorie e sportive</li>
            <li>Competenze in benessere e educazione motoria</li>
            <li>Capacità di lavoro in team e gestione di gruppi</li>
          </ul>
        </p>
        <h4>
          📍 Laurea magistrale in Management dello Sport e delle attività
          Motorie LM-47
        </h4>

        <p>
          <span className="nomi">
            Università Telematica Pegaso [ 12/06/2019 - 29/09/2023 ] Caltagirone
            (CT)
          </span>
          <ul>
            <li>Organizzazione e gestione di eventi e strutture sportive</li>
            <li>Marketing e comunicazione nel settore sportivo</li>
            <li>Leadership e coordinamento di team multidisciplinari</li>
            <li>
              Analisi economica e strategica delle attività motorie e sportive
            </li>
          </ul>
        </p>
        <h4>📍 Master Management dei servizi per lo sport</h4>

        <p>
          <span className="nomi">
            Università Telematica Pegaso [ 20/06/2019 - 09/2019 ] Caltagirone
            (CT)
          </span>
          <ul>
            <li>
              Pianificazione e gestione di servizi sportivi pubblici e privati
            </li>
            <li>
              Sviluppo di strategie per la promozione dell’attività fisica
            </li>
            <li>Coordinamento di risorse umane e strutture operative</li>
            <li>
              Analisi economica e strategica delle attività motorie e sportive
            </li>
          </ul>
        </p>
        <h4>📍 Qualifica professionale di Personal Trainer</h4>

        <p>
          <span className="nomi">
            Asi associazioni sportive sociali italiane [ 06/05/2024 ]
          </span>
          <ul>
            <li>
              Progettazione e gestione di servizi sportivi e programmi di
              attività motoria
            </li>
            <li>
              Sviluppo di strategie per la promozione dello sport e del
              benessere
            </li>
            <li>
              Coordinamento di risorse e team operativi nel settore sportivo
            </li>
          </ul>
        </p>
        <h2>💼 Esperienza Professionale</h2>

        <h4> Allenatore Sportivo</h4>

        <p>
          <span className="nomi">
            Esercito Italiano – Caserma Telecomunicazioni, Chiavari 📅 Aprile
            2006 – Aprile 2007
          </span>
          <ul>
            <li>
              Organizzazione e conduzione di attività sportive per il personale
              militare
            </li>
            <li>
              Promozione del benessere fisico e mentale attraverso programmi di
              allenamento personalizzati
            </li>
            <li>
              Collaborazione con il team logistico per la gestione delle risorse
              sportive
            </li>
          </ul>
        </p>
        <h4> Educatore Scolastico</h4>

        <p>
          <span className="nomi">
            Cooperativa Sociale, Niscemi 📅 settembre 2011 – settembre 2012
          </span>
          <ul>
            <li>
              Supporto educativo a studenti con bisogni speciali e difficoltà di
              apprendimento
            </li>
            <li>
              Progettazione di attività didattiche e ricreative in contesti
              scolastici
            </li>
            <li>
              Sviluppo di strategie organizzative per migliorare l’inclusione e
              la partecipazione
            </li>
          </ul>
        </p>
        <h4> Istruttore Fitness & Fitness Manager</h4>

        <p>
          <span className="nomi">
            New ASD Bobadilla Fitness Club, Ragusa 📅 Agosto 2016 – Dicembre
            2019
          </span>
          <ul>
            <li>
              Gestione delle attività del centro fitness e coordinamento dello
              staf
            </li>
            <li>
              Personal trainer per clienti con obiettivi specifici di salute e
              performance
            </li>
            <li>
              Ideazione di programmi di allenamento individuali e di gruppo
            </li>
          </ul>
        </p>

        <h4> Istruttore Fitness & Personal Trainer</h4>

        <p>
          <span className="nomi">
            Asd Energia-salute e benessere, Valdarno 📅 settembre 2023 –
            settembre 2025
          </span>
          <ul>
            <li>
              Promozione del benessere fisico e mentale attraverso programmi di
              allenamento personalizzati
            </li>
            <li>
              Personal trainer per clienti con obiettivi specifici di salute e
              performance
            </li>
            <li>Ideazione di programmi di allenamento individuali</li>
          </ul>
        </p>
        <h2>🗣 Lingue</h2>
        <p>
          <ul>
            <li>Italiano: madrelingua</li>
            <li>Inglese: scolastico</li>
          </ul>
        </p>
        <h2>💻 Competenze Digitali</h2>

        <p>
          <ul>
            <li>Utilizzo autonomo della posta elettronica</li>
            <li>Conoscenza di Microsoft Office (Word, Excel, PowerPoint)</li>
            <li>Navigazione web con browser (Google Chrome)</li>
            <li>Sistemi operativi: Windows</li>
          </ul>
        </p>

        <h2>🚗 Patente di Guida</h2>
        <p>
          <ul>
            <li>Categoria B</li>
          </ul>
        </p>

        <br />
        <p>
          Giuseppe incarbone – Reggello
          <br />
          <br />
          <img
            src="/firma.png"
            alt="Firma Giuseppe incarbone"
            style={{ width: "150px", marginTop: "10px" }}
          />
          <hr />
          Autorizzo il trattamento dei miei dati personali ai sensi del D.Lgs.
          196/2003 e del Regolamento UE 2016/679 (GDPR).
        </p>
      </div>
    </div>
  )
}

export default Cv
