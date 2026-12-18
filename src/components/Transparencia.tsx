import { motion } from 'framer-motion';

export function Transparencia() {
  return (
    <section id="transparencia" className="pt-26 pb-12 bg-card">
      <div className="container max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <motion.div 
            className="max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-serif text-accent mb-6">Transparencia</h2>
            <p className="text-md md:text-lg text-muted-foreground pb-2 text-justify">
              Trabajamos con claridad y apertura. Por ello, ponemos a disposición de la comunidad la información sobre el uso responsable de nuestros recursos y las acciones que realizamos para cumplir con nuestra misión ambiental y social.
            </p>
          </motion.div>
        </div>
        <div
          style={{
            position: 'relative',
            width: '70%',
            marginLeft: 'auto',
            marginRight: 'auto',
            height: '60vh',   // o '60vh', ajusta a tu gusto
            paddingTop: 0,
            paddingBottom: 0,
            overflow: 'hidden',
            borderRadius: '12px',
            boxShadow: '0 2px 8px 0 rgba(63,69,81,0.16)',
            marginTop: '1.6em',
            marginBottom: '1.2em',
          }}
        >
          <iframe
            loading="lazy"
            style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              top: 0,
              left: 0,
              border: 'none',
              padding: 0,
              margin: 0,
            }}
            src="https://www.canva.com/design/DAHHilBvTHA/d0fEr7Ez1yZXxYObDRd_3g/view?embed"
            allow="fullscreen"
          />
        </div>
        <a
          href="https:&#x2F;&#x2F;www.canva.com&#x2F;design&#x2F;DAHHilBvTHA&#x2F;d0fEr7Ez1yZXxYObDRd_3g&#x2F;view?utm_content=DAHHilBvTHA&amp;utm_campaign=designshare&amp;utm_medium=embeds&amp;utm_source=link"
          target="_blank"
          rel="noopener noreferrer"
          className="block w-fit mx-auto text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
        >
          Transparencia
        </a>
        <a
          href="https:&#x2F;&#x2F;www.canva.com&#x2F;design&#x2F;DAHcJIs6B9Y&#x2F;-4Hd9hbkLO_LthtrLi0khA&#x2F;view?utm_content=DAHcJIs6B9Y&amp;utm_campaign=designshare&amp;utm_medium=embeds&amp;utm_source=link"
          target="_blank"
          rel="noopener noreferrer"
          className="block w-fit mx-auto text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
        >
          Informe Anual 2025
        </a>
        
        <div
          style={{
            position: 'relative',
            width: '50%',
            height: '0',
            paddingTop: '129.4118%',
            paddingBottom: '0',
            boxShadow: '0 2px 8px 0 rgba(63,69,81,0.16)',
            marginTop: '1.6em',
            marginBottom: '0.9em',
            overflow: 'hidden',
            borderRadius: '8px',
            willChange: 'transform',
          }}
        >
          <iframe
            loading="lazy"
            style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              top: 0,
              left: 0,
              border: 'none',
              padding: 0,
              margin: 0,
            }}
            src="https://www.canva.com/design/DAHdF9fMCh0/jme4YumZkmsz0LUdqg7-sw/view?embed"
            allow="fullscreen"
          />
        </div>
        <a
          href="https:&#x2F;&#x2F;www.canva.com&#x2F;design&#x2F;DAHdF9fMCh0&#x2F;jme4YumZkmsz0LUdqg7-sw&#x2F;view?utm_content=DAHdF9fMCh0&amp;utm_campaign=designshare&amp;utm_medium=embeds&amp;utm_source=link" target="_blank"
          rel="noopener"
        >
          Informe Anual 2023
        </a>

        <a
          href="https://canva.link/ntrlzcgu70x58zy"
          target="_blank"
          rel="noopener"
        >
          Donatarias
        </a>



      </div>
    </section>
  );
}




