// Keep the original ImageKit filenames, including spaces in the UG collection.
export const ugPhoto = (id: 41 | 33 | 69 | 31 | 44 | 32 | 39 | 40 | 4 | 2) =>
  encodeURI(
    `/ug-team/la-bawaleshie-outreach/Akomapa_UG_Baweleshie outreach ${id}.jpg`,
  );

export const uccPhoto = (
  id:
    | 1
    | 2
    | 3
    | 4
    | 5
    | 6
    | 7
    | 8
    | 9
    | 10
    | 11
    | 12
    | 13
    | 14
    | 15
    | 16
    | 17
    | 18
    | 19
    | 20
    | 21
    | 22
    | 25
    | 26
    | 27,
) => `/ucc-team/outreach/abeadze-outreach-${id}.jpg`;

type Scene = [src: string, alt: string];
export const collections: Record<string, { place: string; scenes: Scene[] }> = {
  ug: {
    place: "La Bawaleshie",
    scenes: [
      [ugPhoto(4), "Two people walking down a residential lane"],
      [ugPhoto(2), "A conversation outside a home"],
      [ugPhoto(39), "Screening tables under a canopy"],
      [ugPhoto(69), "A volunteer taking notes at the table"],
      [ugPhoto(32), "A visitor sitting across from a volunteer"],
      [ugPhoto(31), "A volunteer adjusting a blood pressure cuff"],
      [ugPhoto(44), "Blood pressure monitor and cuff"],
      [ugPhoto(33), "A volunteer checking a visitor’s arm"],
      [ugPhoto(41), "Gloved hands preparing for a finger prick"],
      [ugPhoto(40), "A masked volunteer performing a finger prick"],
    ],
  },
  ucc: {
    place: "Abeadze",
    scenes: [
      [uccPhoto(10), "The outreach team gathering before screening"],
      [uccPhoto(20), "The Akomapa emblem on a navy shirt"],
      [uccPhoto(13), "A volunteer addressing the seated team"],
      [uccPhoto(14), "A volunteer filling out paperwork"],
      [uccPhoto(19), "A blood pressure cuff being fastened"],
      [
        uccPhoto(7),
        "A visitor speaking with a volunteer during a blood pressure check",
      ],
      [uccPhoto(1), "A clinician examining a visitor"],
      [uccPhoto(15), "A clinician conducting an eye exam"],
      [uccPhoto(17), "A visitor speaking with a member of the outreach team"],
      [uccPhoto(21), "Gloved hands holding a fingertip for testing"],
      [uccPhoto(25), "A clinician at a table of supplies in black and white"],
      [
        uccPhoto(11),
        "A clinician explaining something at the consultation table",
      ],
      [uccPhoto(27), "A smiling volunteer at the outreach table"],
      [uccPhoto(3), "The team together at the outreach site"],
    ],
  },
};
