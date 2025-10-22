// FUNCTION FOR GENERATE DATE (dd/mm/yyyy)
export const timeGenerateFunction = () => {
  const date = new Date();
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = String(date.getFullYear());

  return `${day}/${month}/${year}`;
};

//DISKUSII DATA
export const diskusiiData = [
  {
    id: 1,
    descriptionCard:
      "Лорем ипсум е едноставен модел на текст кој се користел во печатарската индустрија. Лорем ипсум бил индустриски стандард кој се користел како модел уште пред 1500 години, кога непознат печатар зел кутија со букви и ги сложил на таков начин за да направи примерок на книга. И не само што овој модел опстанал пет векови туку почнал да се користи и во електронските медиуми, кој се уште не е променет. Се популаризирал во 60-тите години на дваесеттиот век со издавањето на збирка од страни во кои се наоѓале Lorem Ipsum пасуси, а денес во софтверскиот пакет како што е Aldus PageMaker во кој се наоѓа верзија на Lorem Ipsum.",
    authorCard: "Hristijan Ralevski",
    date: timeGenerateFunction(),
    image: "/starter-files/images/anonimus.jpg",
    time: new Date().toLocaleTimeString("mk-MK", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  },
  {
    id: 2,
    descriptionCard:
      "Лорем ипсум е едноставен модел на текст кој се користел во печатарската индустрија. Лорем ипсум бил индустриски стандард кој се користел како модел уште пред 1500 години, кога непознат печатар зел кутија со букви и ги сложил на таков начин за да направи примерок на книга. И не само што овој модел опстанал пет векови туку почнал да се користи и во електронските медиуми, кој се уште не е променет. ",

    authorCard: "Ralevski Igor",
    image: "/starter-files/images/anonimus.jpg",
    date: timeGenerateFunction(),

    time: new Date().toLocaleTimeString("mk-MK", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  },
  {
    id: 3,
    descriptionCard:
      "Лорем ипсум е едноставен модел на текст кој се користел во печатарската индустрија. Лорем ипсум бил индустриски стандард кој се користел како модел уште пред 1500 години, кога непознат печатар зел кутија со букви и ги сложил на таков начин за да направи примерок на книга. ",

    authorCard: "Hristijan Ralevski",
    image: "/starter-files/images/anonimus.jpg",
    date: timeGenerateFunction(),

    time: new Date().toLocaleTimeString("mk-MK", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  },
  {
    id: 4,
    descriptionCard:
      "Лорем ипсум е едноставен модел на текст кој се користел во печатарската индустрија. Лорем ипсум бил индустриски стандард кој се користел како модел уште пред 1500 години, кога непознат печатар зел кутија со букви и ги сложил на таков начин за да направи примерок на книга. ",

    authorCard: "Hristijan Ralevski",
    image: "/starter-files/images/anonimus.jpg",
    date: timeGenerateFunction(),

    time: new Date().toLocaleTimeString("mk-MK", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  },
  {
    id: 5,
    descriptionCard:
      "Лорем ипсум е едноставен модел на текст кој се користел во печатарската индустрија. Лорем ипсум бил индустриски стандард кој се користел како модел уште пред 1500 години, кога непознат печатар зел кутија со букви и ги сложил на таков начин за да направи примерок на книга. ",

    authorCard: "Hristijan Ralevski",
    image: "/starter-files/images/anonimus.jpg",
    date: timeGenerateFunction(),

    time: new Date().toLocaleTimeString("mk-MK", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  },
  {
    id: 6,
    descriptionCard:
      "Лорем ипсум е едноставен модел на текст кој се користел во печатарската индустрија. Лорем ипсум бил индустриски стандард кој се користел како модел уште пред 1500 години.",

    authorCard: "Hristijan Ralevski",
    image: "/starter-files/images/anonimus.jpg",
    date: timeGenerateFunction(),

    time: new Date().toLocaleTimeString("mk-MK", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  },
  {
    id: 7,
    descriptionCard:
      "Lorem Ipsum е едноставен модел на текст кој се користел во печатарската индустрија. Lorem ipsum бил индустриски стандард кој се користел како модел уште пред 1500 години, кога непознат печатар зел кутија со букви и ги сложил на таков начин за да направи примерок на книга. ",

    authorCard: "Hristijan Ralevski",
    image: "/starter-files/images/anonimus.jpg",
    date: timeGenerateFunction(),

    time: new Date().toLocaleTimeString("mk-MK", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  },
  {
    id: 8,
    descriptionCard:
      "Лорем ипсум е едноставен модел на текст кој се користел во печатарската индустрија. Лорем ипсум бил индустриски стандард кој се користел како модел уште пред 1500 години, кога непознат печатар зел кутија со букви и ги сложил на таков начин за да направи примерок на книга. ",

    authorCard: "Hristijan Ralevski",
    image: "/starter-files/images/anonimus.jpg",
    date: timeGenerateFunction(),

    time: new Date().toLocaleTimeString("mk-MK", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  },
  {
    id: 9,
    descriptionCard:
      "Лорем ипсум е едноставен модел на текст кој се користел во печатарската индустрија. Лорем ипсум бил индустриски стандард кој се користел како модел уште пред 1500 години, кога непознат печатар зел кутија со букви и ги сложил на таков начин за да направи примерок на книга. И не само што овој модел опстанал пет векови туку почнал да се користи и во електронските медиуми, кој се уште не е променет. ",
    date: timeGenerateFunction(),

    authorCard: "Hristijan Ralevski",
    image: "/starter-files/images/anonimus.jpg",

    time: new Date().toLocaleTimeString("mk-MK", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  },
  {
    id: 10,
    descriptionCard:
      "Лорем ипсум е едноставен модел на текст кој се користел во печатарската индустрија. Лорем ипсум бил индустриски стандард кој се користел како модел уште пред 1500 години, кога непознат печатар зел кутија со букви и ги сложил на таков начин за да направи примерок на книга. И не само што овој модел опстанал пет векови туку почнал да се користи и во електронските медиуми, кој се уште не е променет. ",

    authorCard: "Hristijan Ralevski",
    image: "/starter-files/images/anonimus.jpg",
    date: timeGenerateFunction(),

    time: new Date().toLocaleTimeString("mk-MK", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  },
  {
    id: 11,
    descriptionCard:
      " Доколку планирате да ги користите пасусите на моделот на Lorem Ipsum , треба да се осигурате дека во содржината на текстот не се крие некоја скриена непријатна порака. Сите генератори на Lorem Ipsum кои се наоѓаат на Интернет се направени да повторуваат претходно дефинирани зборови. Тоа го овој гeнератор на Lorem Ipsum пасуси прв вистински генератор достапен на Интернет. ",

    authorCard: "Hristijan Ralevski",
    image: "/starter-files/images/anonimus.jpg",
    date: timeGenerateFunction(),

    time: new Date().toLocaleTimeString("mk-MK", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  },
  {
    id: 12,
    descriptionCard:
      "Lorem Ipsum е едноставен модел на текст кој се користел во печатарската индустрија. Lorem ipsum бил индустриски стандард кој се користел како модел уште пред 1500 години, кога непознат печатар зел кутија со букви и ги сложил на таков начин за да направи примерок на книга. ",
    date: timeGenerateFunction(),

    authorCard: "Hristijan Ralevski",
    image: "/starter-files/images/anonimus.jpg",
    time: new Date().toLocaleTimeString("mk-MK", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  },
  {
    id: 13,
    descriptionCard:
      "Стандардниот дел на Lorem Ipsum кој се користел уште од 1500-та година е репродуциран според одредени потреби. Поглавјето 1.10.32 и 1.10.33 од книгата  која ја напишал Cicerо се исто така преработени во оригиналната форма заедно со англиската верзија на H. Rackham од 1914 година. ",

    authorCard: "Hristijan Ralevski",
    image: "/starter-files/images/anonimus.jpg",
    date: timeGenerateFunction(),

    time: new Date().toLocaleTimeString("mk-MK", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  },
  {
    id: 14,
    descriptionCard:
      "Lorem Ipsum е едноставен модел на текст кој се користел во печатарската индустрија. Lorem ipsum бил индустриски стандард кој се користел како модел уште пред 1500 години, кога непознат печатар зел кутија со букви и ги сложил на таков начин за да направи примерок на книга. ",

    authorCard: "Hristijan Ralevski",
    image: "/starter-files/images/anonimus.jpg",
    date: timeGenerateFunction(),

    time: new Date().toLocaleTimeString("mk-MK", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  },
  {
    id: 15,
    descriptionCard:
      "Lorem Ipsum е едноставен модел на текст кој се користел во печатарската индустрија. Lorem ipsum бил индустриски стандард кој се користел како модел уште пред 1500 години, кога непознат печатар зел кутија со букви и ги сложил на таков начин за да направи примерок на книга. ",

    authorCard: "Hristijan Ralevski",
    image: "/starter-files/images/anonimus.jpg",
    date: timeGenerateFunction(),

    time: new Date().toLocaleTimeString("mk-MK", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  },
  {
    id: 16,
    descriptionCard:
      "Lorem Ipsum е едноставен модел на текст кој се користел во печатарската индустрија. Lorem ipsum бил индустриски стандард кој се користел како модел уште пред 1500 години, кога непознат печатар зел кутија со букви и ги сложил на таков начин за да направи примерок на книга. ",

    authorCard: "Hristijan Ralevski",
    image: "/starter-files/images/anonimus.jpg",
    date: timeGenerateFunction(),

    time: new Date().toLocaleTimeString("mk-MK", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  },
  {
    id: 17,
    descriptionCard:
      "Lorem Ipsum е едноставен модел на текст кој се користел во печатарската индустрија. Lorem ipsum бил индустриски стандард кој се користел како модел уште пред 1500 години, кога непознат печатар зел кутија со букви и ги сложил на таков начин за да направи примерок на книга. ",

    authorCard: "Hristijan Ralevski",
    image: "/starter-files/images/anonimus.jpg",
    date: timeGenerateFunction(),

    time: new Date().toLocaleTimeString("mk-MK", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  },
  {
    id: 18,
    descriptionCard:
      "Lorem Ipsum е едноставен модел на текст кој се користел во печатарската индустрија. Lorem ipsum бил индустриски стандард кој се користел како модел уште пред 1500 години, кога непознат печатар зел кутија со букви и ги сложил на таков начин за да направи примерок на книга. ",

    authorCard: "Hristijan Ralevski",
    image: "/starter-files/images/anonimus.jpg",
    date: timeGenerateFunction(),

    time: new Date().toLocaleTimeString("mk-MK", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  },
  {
    id: 19,
    descriptionCard:
      "Lorem Ipsum е едноставен модел на текст кој се користел во печатарската индустрија. Lorem ipsum бил индустриски стандард кој се користел како модел уште пред 1500 години, кога непознат печатар зел кутија со букви и ги сложил на таков начин за да направи примерок на книга. ",

    authorCard: "Hristijan Ralevski",
    image: "/starter-files/images/anonimus.jpg",
    date: timeGenerateFunction(),

    time: new Date().toLocaleTimeString("mk-MK", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  },
  {
    id: 20,
    descriptionCard:
      "Lorem Ipsum е едноставен модел на текст кој се користел во печатарската индустрија. Lorem ipsum бил индустриски стандард кој се користел како модел уште пред 1500 години, кога непознат печатар зел кутија со букви и ги сложил на таков начин за да направи примерок на книга. ",
    authorCard: "Hristijan Ralevski",
    date: timeGenerateFunction(),

    image: "/starter-files/images/anonimus.jpg",
    time: new Date().toLocaleTimeString("mk-MK", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  },
];

const saveData = JSON.parse(localStorage.getItem("diskusiiData"));
if (!Array.isArray(saveData)) {
  localStorage.setItem("diskusiiData", JSON.stringify(diskusiiData));
} else {
  diskusiiData.length = 0;
  diskusiiData.push(...saveData);
}
