import * as React from 'react'
import { ScrollView } from 'react-native'
import { H1, P, H2 } from '@/components/ui/typography'

export default function Screen() {
  return (
    <ScrollView className="flex-1 p-6">
      <H1 className="mb-4">Sobre nosotros</H1>
      <P className="mb-5">
        El Ministerio de Medio Ambiente y Recursos Naturales (MMARN) de la República Dominicana es
        el órgano rector encargado de la gestión del medio ambiente, los ecosistemas y los recursos
        naturales, con el fin de conservar el patrimonio natural, promover el desarrollo sostenible
        y garantizar un ambiente sano para la sociedad.
      </P>
      <H2 className="mb-4">Historia</H2>
      <P className="mb-5">
        El MMARN fue creado en el año 2000 como Secretaría de Estado de Medio Ambiente y Recursos
        Naturales mediante la Ley n.º 64-00, integrando entidades como el Instituto Nacional de
        Recursos Hidráulicos (INDRHI), el Jardín Botánico Nacional, el Parque Zoológico Nacional, el
        Acuario Nacional y el Museo Nacional de Historia Natural. En 2010, se convirtió en
        ministerio por el decreto n.º 56-10. La protección ambiental en el país tiene raíces en
        decretos desde 1844 sobre conservación de bosques, evolucionando con leyes posteriores como
        la de 1928 sobre reservas forestales y la de 1931 sobre biodiversidad.
      </P>
      <H2 className="mb-4">Misión</H2>
      <P className="mb-5">
        Regir la gestión del medio ambiente, los recursos naturales, los ecosistemas y sus servicios
        para conservar el patrimonio natural de la nación, alcanzar el desarrollo sostenible y
        garantizar el derecho de la sociedad a un ambiente sano.
      </P>
      <H2 className="mb-4">Visión</H2>
      <P className="mb-5">
        Ser una institución eficaz, eficiente y transparente que gestiona de manera participativa la
        incorporación de la dimensión ambiental en las políticas públicas y en las decisiones y
        acciones de la sociedad, para contribuir al desarrollo sostenible del país.
      </P>
    </ScrollView>
  )
}
