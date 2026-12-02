import { ArrowRight, Check } from "lucide-react"

export const heroSystemUrl = "https://herosystem.herocashbrasil.com.br/"

const features = [
  "Emissão de NF-e, NFS-e, NFC-e e MDF-e",
  "Controle de estoque",
  "Frente de caixa (PDV)",
  "Controle financeiro e fluxo de caixa",
  "Relatórios de vendas, estoque e financeiro",
  "Clientes, fornecedores e produtos em um só lugar",
]

export default function HeroSystemSection() {
  return (
    <section aria-labelledby="hero-system-title" className="px-4 py-16 md:py-24">
      <div className="grid gap-10 rounded-3xl bg-black px-6 py-12 text-white md:px-12 md:py-16 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col justify-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-yellow-400">Hero System</p>
          <h2
            id="hero-system-title"
            className="mt-4 text-4xl font-bold leading-tight tracking-tight md:text-5xl"
          >
            O sistema de gestão que simplifica o seu negócio
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-gray-300">
            Emita notas fiscais em segundos, controle seu estoque e suas finanças de forma fácil e
            intuitiva. 100% online, sem instalação, para MEI, pequenas e médias empresas.
          </p>
          <a
            href={heroSystemUrl}
            className="group mt-10 inline-flex w-fit items-center gap-2 rounded-xl bg-yellow-400 px-6 py-3 text-lg font-semibold text-black transition-colors hover:bg-yellow-500"
          >
            Conheça o Hero System
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </div>
        <ul className="grid content-center gap-4 sm:grid-cols-2">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-3 rounded-2xl bg-white/5 p-5">
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-yellow-400" aria-hidden="true" />
              <span className="leading-6">{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
