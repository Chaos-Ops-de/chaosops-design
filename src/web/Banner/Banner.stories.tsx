import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Banner } from './Banner';
import { Button } from '../Button';

const meta = {
  title: 'Web/Banner',
  component: Banner,
  args: { children: 'Neue Version verfügbar. Lade die Seite neu, um sie zu nutzen.' },
} satisfies Meta<typeof Banner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Info: Story = {};

export const Warning: Story = {
  args: { type: 'warning', children: 'Wartungsarbeiten am Samstag zwischen 02:00 und 04:00 Uhr.' },
};

export const Error: Story = {
  args: { type: 'error', children: 'Der Server antwortet nur verzögert. Änderungen werden später synchronisiert.' },
};

export const Success: Story = {
  args: { type: 'success', children: 'Die Verbindung wurde wiederhergestellt.' },
};

export const WithTitle: Story = {
  args: {
    type: 'warning',
    title: 'Eingeschränkter Betrieb',
    children: 'Der Export dauert aktuell länger als gewöhnlich.',
  },
};

/** Stays until the user closes it; a Toast is for transient news instead. */
export const Dismissible: Story = {
  render: (args) => {
    const [open, setOpen] = useState(true);
    return open ? (
      <Banner {...args} onDismiss={() => setOpen(false)} />
    ) : (
      <Button variant="outline" onClick={() => setOpen(true)}>Banner wieder anzeigen</Button>
    );
  },
};

/** Edge-to-edge system notice at the very top of the app or site. */
export const Bar: Story = {
  parameters: { layout: 'fullscreen' },
  args: {
    type: 'warning',
    variant: 'bar',
    children:
      'Der E-Mail-Versand ist momentan beeinträchtigt. Einladungen, Bestätigungs- und Passwort-Mails kommen eventuell verzögert oder gar nicht an.',
    onDismiss: () => {},
  },
};

/** Bar with actions — outline buttons take the banner's hue. */
export const BarWithActions: Story = {
  parameters: { layout: 'fullscreen' },
  args: {
    type: 'warning',
    variant: 'bar',
    title: 'Support-Modus',
    children: 'Jugendgruppe St. Martin · Restzeit 1 h 42 min',
    role: 'status',
    actions: (
      <>
        <Button size="xs" variant="outline">+2 h verlängern</Button>
        <Button size="xs" variant="outline">Support beenden</Button>
      </>
    ),
  },
};

/** Several bars stack without gaps; each keeps its own bottom rule. */
export const BarStack: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <div>
      <Banner type="error" variant="bar" onDismiss={() => {}}>
        Störung: Anmeldungen schlagen gerade fehl. Wir arbeiten an einer Lösung.
      </Banner>
      <Banner type="info" variant="bar">
        Support-Modus aktiv: ChaosOps-Support ist in eurer Organisation und hilft euch gerade.
      </Banner>
    </div>
  ),
};
