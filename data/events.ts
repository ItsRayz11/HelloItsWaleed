// Event photos. Names of the people pictured are not confirmed yet: when they are, add
// `person` (e.g. "Jane Doe, Head of X at OKX") and it will show in the caption.
// Labels below only state what is visible in the photo (a company shirt, the stage).
export type EventPhoto = {
  src: string;
  alt: string;
  label?: string;
  person?: string;
};

export type EventEntry = {
  name: string;
  location: string;
  photos: EventPhoto[];
};

const DIR = "/images/events/token2049-singapore";

export const TOKEN2049_SINGAPORE: EventEntry = {
  name: "TOKEN2049",
  location: "Singapore",
  photos: [
    {
      src: `${DIR}/binance-meeting.jpg`,
      alt: "Waleed with a member of the Binance team at TOKEN2049 Singapore",
      label: "Binance",
    },
    {
      src: `${DIR}/okx-meeting.jpg`,
      alt: "Waleed with a member of the OKX team at TOKEN2049 Singapore",
      label: "OKX",
    },
    {
      src: `${DIR}/venue-meeting.jpg`,
      alt: "Waleed with a TOKEN2049 Singapore attendee in the main hall",
    },
    {
      src: `${DIR}/evening-meeting.jpg`,
      alt: "Waleed with an industry guest at a TOKEN2049 evening event",
    },
    {
      src: `${DIR}/main-stage-panel.jpg`,
      alt: "Panel discussion on the TOKEN2049 Singapore main stage",
      label: "Main stage",
    },
  ],
};
