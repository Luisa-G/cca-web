import { useState } from "react";
import { Copy, Check } from "lucide-react";

const donativos: string[] = [
  "Equipo de seguridad (guantes, chalecos, zapatos de seguridad, mandiles, etc.)",
  "Contenedores: Rejas de plástico, maxi costales",
  "Gasolina o vales de combustible",
  "Artículos en buen estado que podamos vender o intercambiar como parte de nuestras estrategias de procuración de fondos",
];

const datos: { label: string; value: string; copiable?: boolean }[] = [
  { label: "Beneficiario", value: "Centro de Cultura Ambiental de Chihuahua, A.C.", copiable: true  },
  { label: "Cuenta Maestra Pyme BBVA", value: "0121352938", copiable: true  },
  { label: "CLABE interbancaria", value: "012150001213529383", copiable: true },
  { label: "RFC", value: "CCA230210RB1", copiable: true },
  { label: "Régimen fiscal", value: "Personas Morales con fines no lucrativos"},
  { label: "Mirador 4508, Campestre Washington\nChihuahua, Chih., CP 31215\nCel. 6142154235", value: "" },
];

export function Donar() {
  const [copiado, setCopiado] = useState<string | null>(null);

  const copiar = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiado(label);
      setTimeout(() => setCopiado(null), 2000);
    } catch {
      // El portapapeles puede no estar disponible; no hacemos nada
    }
  };

  return (
    <section id="donar" className="pt-26 bg-background">
      {/* Introducción */}
      <div className="container max-w-7xl mx-auto px-6 md:px-12 pt-10 pb-8">
        <h2 className="text-3xl md:text-4xl font-serif text-accent mb-6">
          Tu apoyo transforma Chihuahua
        </h2>
        <p className="italic text-md md:text-lg text-muted-foreground pb-2">
          Somos una Organización Comprometida
        </p>
        <p className="text-md md:text-lg text-muted-foreground pb-2 text-justify">
          <b>Centro de Cultura Ambiental de Chihuahua A.C.</b> es una <b>Asociación Civil sin fines de lucro</b> con autorización para expedir <b>recibos deducibles de impuestos</b>.
        </p>
        <p className="text-md md:text-lg text-muted-foreground pb-2 text-justify">
          Los recursos que obtenemos —ya sea a través de la <b>venta de materiales reciclables</b> o por <b>donativos directos</b>— se destinan exclusivamente a la <b>administración y operación de nuestros programas</b> educativos, ambientales y de voluntariado.
        </p>
        <p className="text-md md:text-lg text-muted-foreground pb-2 text-justify">
          <b>Tu colaboración es fundamental</b> para seguir transformando nuestra comunidad. <b>Puedes contribuir de las siguientes formas:</b>
        </p>
      </div>

      {/* Donativos en especie */}
      <div id="donativos-especie" className="container max-w-7xl mx-auto px-6 md:px-12 pt-2 pb-8">
        <h3 className="text-2xl md:text-3xl font-serif text-accent mb-6 text-center">
          Donativos en especie
        </h3>
        <p className="text-md md:text-lg text-muted-foreground pb-4 text-center">
          Apóyanos con insumos que necesitamos para operar, como:
        </p>

        <div className="mx-auto max-w-3xl rounded-md border p-5 bg-muted">
          <ul className="list-disc pl-5 space-y-1 text-md md:text-lg text-muted-foreground leading-relaxed sm:columns-2 sm:gap-10">
            {donativos.map((item) => (
              <li key={item} className="break-inside-avoid">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <p className="text-md text-muted-foreground pt-6 text-center">
          Para coordinar la entrega de tu donativo, escríbenos a{" "}
          <a href="mailto:culturambiental.mx@gmail.com" className="font-bold underline">
            culturambiental.mx@gmail.com
          </a>{" "}
          o llama al{" "}
          <a href="tel:+526142154235" className="font-bold underline">
            614 215 4235
          </a>
          .
        </p>
      </div>

      {/* Donativos económicos */}
      <div id="donativos-economicos" className="container max-w-7xl mx-auto px-6 md:px-12 pt-2 pb-12">
        <h3 className="text-2xl md:text-3xl font-serif text-accent mb-6 text-center">
          Donativos económicos
        </h3>
        <p className="text-md md:text-lg text-muted-foreground pb-4 text-center">
          Puedes realizar una transferencia o depósito con los siguientes datos:
        </p>

        <div className="mx-auto max-w-3xl rounded-md border p-5 bg-muted">
          <dl className="divide-y divide-border">
            {datos.map(({ label, value, copiable }) => (
              <div
                key={label}
                className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <dt className="text-md text-muted-foreground whitespace-pre-line">{label}</dt>
                <dd className="flex items-center gap-2 text-md md:text-lg font-bold text-muted-foreground break-all">
                  {value}
                  {copiable && (
                    <button
                      type="button"
                      aria-label={`Copiar ${label}`}
                      onClick={() => copiar(label, value)}
                      className="p-1 rounded-md hover:bg-background transition-colors"
                    >
                      {copiado === label ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <p className="text-md text-muted-foreground pt-6 text-center">
          Contáctanos para más información al{" "}
          <a href="tel:+526142154235" className="font-bold underline">
            614 215 4235
          </a>{" "}
          o al correo{" "}
          <a href="mailto:culturambiental.mx@gmail.com" className="font-bold underline">
            culturambiental.mx@gmail.com
          </a>{" "}
        </p>
        <p className="text-md text-muted-foreground text-center">
          Si deseas <b>comprobante fiscal</b>, envíanos tu <b>cédula de situación fiscal</b> al mismo correo o teléfono.
        </p>
        <p className="text-md text-muted-foreground pt-3 text-center">
          Somos donataria autorizada y podemos emitir recibos deducibles de impuestos.
        </p>
      </div>
    </section>
  );
}
