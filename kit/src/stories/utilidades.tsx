import type { ReactNode } from 'react'
import { clock, day, dayAndTime, duration, timeAgo, zoneLabel } from '@hor4z/tools/format'
import { bytes, count, counted, decimals, delta, plural, share, span, withUnit } from '@hor4z/tools/format'
import { colorForName } from '@humans/ui/lib/colors'
import { Table } from '@humans/ui/table'
import { A11y, Example, Mono, Page, Practices, Rich, Section } from '../kit'

const RIGHT_NOW = new Date('2026-03-09T18:20:00-03:00')
const A_WHILE_AGO = new Date('2026-03-09T18:00:00-03:00')
const CLOSING = new Date('2026-03-09T23:59:00-03:00')

/** Cada fila es la llamada de verdad y su resultado de verdad: el valor sale de correr la función, no de un texto escrito al lado. */
function RowFixture({ call, out }: { call: string; out: string }) {
  return (
    <Table.Row>
      <Table.Cell><Mono>{call}</Mono></Table.Cell>
      <Table.Cell><Rich text={out} /></Table.Cell>
    </Table.Row>
  )
}

function TableFixture({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Table label={label} minWidth={520}>
      <Table.Header>
        <Table.Row>
          <Table.Head>Cómo se llama</Table.Head>
          <Table.Head>Qué devuelve</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>{children}</Table.Body>
    </Table>
  )
}

export function UtilidadesStory() {
  return (
    <Page
      title="Utilidades"
      kind="Fundamentos"
      imports="import { timeAgo } from '@hor4z/tools/format'"
      lead="Funciones y hooks compartidos para dar formato a los datos y resolver comportamientos frecuentes."
    >
      <Section title="Tablas en memoria" note="`useTable` combina búsqueda, filtros, orden y paginación. El ejemplo completo está en [Table](#table).">
        <TableFixture label="Utilidades de tabla">
          <RowFixture call="useTable({ rows, search, fields, sorters, pageSize })" out="Estado y filas derivadas, sin modificar los datos originales." />
          <RowFixture call="setQuery(text) · setFilters(values)" out="Actualizan la búsqueda o las condiciones y vuelven a la primera página." />
          <RowFixture call="toggleSort(key) · setPage(index)" out="Alternan el orden y cambian la página dentro del rango válido." />
          <RowFixture call="counts(key)" out="Cuenta opciones respetando los otros filtros, sin aplicar el filtro consultado." />
          <RowFixture call="rows · filteredRows · from · to · total" out="Filas de la página, conjunto filtrado e intervalo para la paginación." />
        </TableFixture>
      </Section>
      <Section
        title="Fecha y hora"
        note="Todas escriben en es-AR y toman la zona del contenido, no la del navegador. Sin `zone` usan la de quien mira, que es lo correcto cuando el dato es suyo."
      >
        <TableFixture label="Las funciones de fecha y hora">
          <RowFixture call="clock(cierre)" out={clock(CLOSING)} />
          <RowFixture call="day(cierre)" out={day(CLOSING)} />
          <RowFixture call="day(cierre, { full: true })" out={day(CLOSING, { full: true })} />
          <RowFixture call="dayAndTime(cierre)" out={dayAndTime(CLOSING)} />
          <RowFixture call="timeAgo(hace20min)" out={timeAgo(A_WHILE_AGO, { now: RIGHT_NOW })} />
          <RowFixture call="duration(5430)" out={duration(5430)} />
          <RowFixture call="zoneLabel('Europe/Madrid')" out={zoneLabel('Europe/Madrid', RIGHT_NOW)} />
        </TableFixture>
      </Section>

      <Section
        title="Números y valores"
        note="Separador de miles con punto y decimal con coma, que es como se escribe acá. `plural` existe porque el castellano no se resuelve sumando una `s`."
      >
        <TableFixture label="Las funciones de número">
          <RowFixture call="count(1250)" out={count(1250)} />
          <RowFixture call="decimals(9.84)" out={decimals(9.84)} />
          <RowFixture call="share(18, 24).count" out={share(18, 24).count} />
          <RowFixture call="share(18, 24).percent" out={share(18, 24).percent} />
          <RowFixture call="withUnit(45, 'min')" out={withUnit(45, 'min')} />
          <RowFixture call="span(3, 7, 'entregas')" out={span(3, 7, 'entregas')} />
          <RowFixture call="delta(12, { percent: true })" out={delta(12, { percent: true })} />
          <RowFixture call="bytes(2400000)" out={bytes(2400000)} />
          <RowFixture call="plural(1, ['actividad', 'actividades'])" out={plural(1, ['actividad', 'actividades'])} />
          <RowFixture call="counted(1250, ['entrega', 'entregas'])" out={counted(1250, ['entrega', 'entregas'])} />
        </TableFixture>
      </Section>

      <Section
        title="Color"
        note="El color de una persona sale de su nombre, así que la misma persona tiene siempre el mismo tinte en toda la aplicación."
      >
        <TableFixture label="Las funciones de color">
          <RowFixture call="colorForName('Ana Pérez')" out={colorForName('Ana Pérez')} />
          <RowFixture call="colorForName('Bruno Díaz')" out={colorForName('Bruno Díaz')} />
        </TableFixture>
      </Section>

      <Section
        title="Hooks"
        note="Los siete que el paquete trae. Cada uno entra por su propio archivo, así que tocar uno no invalida a los demás."
      >
        <TableFixture label="Los hooks">
          <RowFixture call="useDisclosure()" out="`{ open, onOpen, onClose, onToggle }`" />
          <RowFixture call="announce(texto, { politeness })" out="Lo lee el lector de pantalla: `polite` espera, `assertive` interrumpe" />
          <RowFixture call="useTheme()" out="`{ theme, resolved, setTheme, toggle }`" />
          <RowFixture call="useMediaQuery(query)" out="`true` o `false`, y se entera al cambiar" />
          <RowFixture call="useReducedMotion()" out="`true` si alguien pidió menos movimiento" />
          <RowFixture call="useClipboard()" out="`{ copied, copy }`" />
          <RowFixture call="useDebounce(valor, ms)" out="el valor, cuando dejó de cambiar" />
          <RowFixture call="useLocalStorage(clave, inicial)" out="`[valor, setValor]`, y sincroniza entre pestañas" />
        </TableFixture>
      </Section>

      <Section title="Cómo se escribe">
        <Example code={`import { timeAgo } from '@hor4z/tools/format'
import { counted } from '@hor4z/tools/format'
import { useDisclosure } from '@humans/ui/lib/use-disclosure'

<p>{counted(entregas.length, ['entrega', 'entregas'])} · {timeAgo(ultima)}</p>

const { open, onOpen, onClose } = useDisclosure()`} />
      </Section>

      <Section title="Cómo se usa bien">
        <Practices>
          <Practices.Do>Un reloj, una fecha o un relativo se escriben con estas funciones y nunca a mano: hay un test que busca los escritos a mano.</Practices.Do>
          <Practices.Do>Un número con su palabra va con `counted`, que resuelve el plural.</Practices.Do>
          <Practices.Dont>No armes una fecha con `new Date('2026-03-09')`: eso se interpreta en UTC y acá es el 8 a las 21.</Practices.Dont>
        </Practices>
      </Section>

      <A11y>
        <A11y.Item>{'Una fecha escrita para una máquina viaja aparte con `machineTime`, adentro de un `<time dateTime>`: ahí va el instante en UTC, que no depende de quién mire.'}</A11y.Item>
        <A11y.Item>`announce` (de `@hor4z/tools/a11y`) escribe en una sola región viva por cortesía para todo el documento: dos regiones compitiendo se pisan y el lector anuncia una sola.</A11y.Item>
        <A11y.Item>`useReducedMotion` es para darle otra salida a lo que informa por moverse, no para congelarlo.</A11y.Item>
      </A11y>
    </Page>
  )
}
