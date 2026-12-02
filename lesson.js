const stages = [
  ["Схема", 10, "Пойми, что должно попасть в summary"],
  ["Чтение", 20, "Находи смысл с русской опорой"],
  ["Фразы", 20, "Тест без последнего вопроса. После ответа увидишь перевод и пример."],
  ["Пересказ", 15, "Передавай смысл своими словами"],
  ["Образец", 20, "Разбери работу и напиши свой абзац"],
  ["Проба", 25, "Напиши summary с таймером"],
  ["Проверка", 10, "Доработай текст по критериям"]
];

const phrases = [
  ["The article deals with …","В статье речь идёт о…","тема","Deals with здесь значит «рассматривает» или «посвящена». После with — тема: существительное или глагол на -ing.","The article deals with the growth of bike sharing.","В статье речь идёт о росте популярности велопроката.","The article ___ the growth of bike sharing.","deals with","Вариант из инструкции: is devoted to + тема."],
  ["The purpose of the article is to …","Цель статьи — …","цель","После to — глагол: inform (сообщить), explain (объяснить), determine (выяснить), compare (сравнить), persuade (убедить).","The purpose of the article is to explain why people laugh.","Цель статьи — объяснить, почему люди смеются.","The purpose of the article ___ explain why people laugh.","is to","Elucidate — прояснить, substantiate — подкрепить доказательствами."],
  ["The author begins by explaining …","Сначала автор объясняет…","начало изложения","Begins by explaining — «начинает с объяснения». После by ставь глагол на -ing, например begins by describing — «сначала описывает».","The author begins by explaining why the curriculum keeps expanding.","Сначала автор объясняет, почему учебная программа продолжает расширяться.","The author ___ explaining why the curriculum keeps expanding.","begins by","После explaining можно поставить why, how или существительное."],
  ["The author emphasizes the importance of …","Автор подчёркивает важность…","акцент","Emphasizes — «подчёркивает», importance — «важность». После of — существительное или глагол на -ing. Stresses тоже значит «подчёркивает».","The author emphasizes the importance of giving teachers more freedom.","Автор подчёркивает важность большей свободы для учителей.","The author ___ the importance of giving teachers more freedom.","emphasizes|emphasises|stresses","Special emphasis is placed on … — особое внимание уделяется…"],
  ["The author goes on to say that …","Далее автор говорит, что…","добавление","Goes on to say — «далее говорит». После that напиши полную мысль: кто или что и что происходит.","The author goes on to say that mobile access makes frequent contact easier.","Далее автор говорит, что мобильный интернет помогает чаще общаться.","The author ___ that mobile access makes frequent contact easier.","goes on to say|further states|also states","The author further states that … — далее автор отмечает, что…"],
  ["However, …","Однако…","противопоставление","В начале предложения после However ставь запятую.","However, greater freedom may lead to uneven school standards.","Однако бо́льшая свобода может привести к различиям в стандартах школ.","___, greater freedom may lead to uneven school standards.","however|nevertheless","Для сравнения подходит while — «в то время как», для результата — therefore, thus — «поэтому»."],
  ["The author concludes that …","Автор приходит к выводу, что…","вывод автора","Concludes — «делает вывод». Используй, если автор подводит итог. После that напиши полную мысль.","The author concludes that curriculum reform is likely to be slow.","Автор приходит к выводу, что реформа учебной программы, скорее всего, будет медленной.","The author ___ that curriculum reform is likely to be slow.","concludes","It follows from these findings that … — Из этих результатов следует, что…"]
];

const readings = [
  {
    name:"Школа", source:"Weakness of the school system", type:"Статья из задания",
    thesis:"Автор объясняет, как перегруженная учебная программа мешает глубокому обучению и почему изменить её трудно.",
    blocks:[
      ["Schools keep adding material as knowledge grows. A crowded curriculum leaves teachers little time to explore topics in depth. Pupils may remember many facts while having fewer chances to think creatively or critically.","Школы добавляют материал по мере роста знаний. Из-за перегруженной программы у учителей мало времени на глубокое изучение тем. Ученики могут запомнить много фактов, но у них меньше возможностей мыслить творчески и критически.","Расширение программы → меньше глубины."],
      ["Exam results can become the main goal of teaching. Some teachers want more freedom to adapt courses to their students, although this could create differences in standards between schools.","Результаты экзаменов могут стать главной целью обучения. Некоторые учителя хотят больше свободы, чтобы подстраивать курсы под учеников, хотя это может привести к разным стандартам в разных школах.","Гибкость помогает адаптировать обучение, но создаёт риск разницы в стандартах."],
      ["Excess work moves into homework and reduces time for social development. Teaching fewer topics in greater depth is one possible remedy, but changing the curriculum would take time and workers increasingly need knowledge across several areas.","Лишняя нагрузка уходит в домашние задания и сокращает время на социальное развитие. Один вариант — изучать меньше тем глубже, но пересмотр программы потребует времени, а на рынке труда всё больше нужны знания в разных областях.","Домашняя нагрузка растёт. У реформы есть практические ограничения."]
    ],
    words:[["curriculum","учебная программа"],["in depth","углублённо"],["adapt courses to","подстраивать курсы под"],["standards","стандарты обучения"],["workload","учебная нагрузка"]],
    question:"Какое предложение лучше передаёт проблему статьи?",
    choices:["Schools should make all examinations easier.","A crowded curriculum can limit deeper learning.","Teachers are against any changes to the curriculum."], correct:1,
    why:"Главная причинная связь — перегрузка сокращает время на глубокое обучение. В тексте есть учителя, которые предлагают изменения."
  },
  {
    name:"Культура",source:"The Biggest Cultural Differences Are Personal Differences, Csaba Toth",type:"Статья из задания",
    thesis:"По мнению автора, внутри одной страны и даже одной команды люди могут сильно различаться, потому что каждый принадлежит к разным группам и имеет свои предпочтения.",
    blocks:[
      ["We often call disagreements with people from our own country personal and those with foreigners cultural. Toth argues that major cultural differences can be found within countries too.","Разногласия с соотечественниками мы часто называем личными, а с иностранцами — культурными. Тот утверждает, что существенные культурные различия встречаются и внутри стран.","Национальность слабо объясняет причины разногласий."],
      ["People belong to several groups at once. In groups we did not choose, we may follow shared rules even if our own values differ. When we choose a profession or hobby, we may find people whose preferences resemble ours.","Люди одновременно принадлежат к нескольким группам. В группах, которые мы не выбирали, мы можем следовать общим правилам, хотя наши ценности различаются. Выбирая профессию или хобби, мы можем найти людей с похожими предпочтениями.","Общее поведение группы может скрывать разные убеждения."],
      ["A team can therefore be multicultural even when everyone comes from the same country. Differences that are usually hidden can become visible under pressure.","Поэтому команда может быть многокультурной, даже если все из одной страны. Различия, которые обычно скрыты, могут проявиться под давлением.","Культурные различия могут проявляться в любой команде."]
    ],
    words:[["disagreement","разногласие"],["within countries","внутри стран"],["conform to norms","подстраиваться под нормы"],["shared values","общие ценности"],["under pressure","под давлением"]],
    question:"Что, по Тоту, можно заключить из того, что все в группе соблюдают одни правила?",
    choices:["Их личные ценности точно совпадают.","Они принадлежат только к одной культурной группе.","Они могут вести себя одинаково при разных ценностях."],correct:2,
    why:"Автор разделяет внешнее поведение и личные убеждения. Правила группы могут влиять на первое."
  },
  {
    name:"Велопрокат",source:"How Bike Sharing Schemes Became Mainstream, Matthew Chandler",type:"Статья из папки",
    thesis:"Велопрокат стал частью городского транспорта благодаря удобству и доступности. Свободный прокат добавил гибкости и создал проблемы, которые может смягчить гибридная система.",
    blocks:[
      ["Bike sharing has become part of urban transport. It attracts commuters, tourists and less experienced cyclists because it offers a convenient and affordable way to get around.","Велопрокат стал частью городского транспорта. Он привлекает тех, кто ездит на работу, туристов и менее опытных велосипедистов благодаря удобству и доступной цене.","Удобство и цена сделали прокат массовым."],
      ["Apps allow users to unlock bikes and, in dockless schemes, leave them away from a fixed station. This flexibility makes hiring easier, but operators also face abandoned bikes and vandalism.","Приложения позволяют разблокировать велосипеды, а в прокате без станций — оставлять их за пределами фиксированной станции. Это упрощает аренду, но операторы сталкиваются с брошенными велосипедами и вандализмом.","Приложения упрощают аренду, свободная парковка создаёт проблемы."],
      ["The author expects the market to grow. Electric vehicles and hybrid schemes with designated parking hubs could shape its future.","Автор ожидает роста рынка. Электротранспорт и гибридные системы с выделенными местами парковки могут повлиять на его будущее.","Рынок может развиваться за счёт новых видов транспорта и гибридной парковки."]
    ],
    words:[["bike sharing scheme","система велопроката"],["commuter","тот, кто регулярно ездит на работу или учёбу"],["dockless","без фиксированных станций"],["abandoned bikes","брошенные велосипеды"],["designated hubs","выделенные пункты"]],
    question:"Какая деталь легко убирается из краткого пересказа?",
    choices:["Точная цена получасовой поездки в Берлине.","Приложения делают прокат доступнее.","Вандализм создаёт проблемы для операторов."],correct:0,
    why:"Точный тариф иллюстрирует доступность. Удобство и проблемы формата — отдельные идеи статьи."
  },
  {
    name:"Смех",source:"Why do people laugh?, Robert Provine",type:"Текст из C1 Advanced Reading",
    thesis:"Смех заразителен и помогает понять отношения между людьми. В разговоре он чаще сопровождает обычные реплики и вписывается в паузы речи.",
    blocks:[
      ["Hearing other people laugh can make us laugh too. Provine describes how laughter spreads through a group even when nobody tells a joke.","Чужой смех может вызвать у нас смех. Провайн описывает, как смех распространяется в группе, даже когда никто не шутит.","Смех заразителен сам по себе."],
      ["Volunteers recorded when and where they laughed. They laughed far more often with others than alone. In public conversations, laughter often followed ordinary remarks, and speakers laughed more frequently than listeners.","Добровольцы записывали, когда и где смеялись. В компании они смеялись намного чаще, чем в одиночестве. В публичных разговорах смех часто следовал за обычными репликами, а говорящие смеялись чаще слушателей.","Наблюдения показывают, что смех — социальный сигнал."],
      ["Laughter usually occurs between phrases without breaking them up. Provine compares it to punctuation and suggests that the nervous system may coordinate it with speech.","Смех обычно возникает между фразами, не разрывая их. Провайн сравнивает его с пунктуацией и предполагает, что нервная система может согласовывать его с речью.","Смех часто отмечает границы фраз. Механизм — предположение автора."]
    ],
    words:[["contagious","заразительный"],["involuntary","непроизвольный"],["ordinary remarks","обычные реплики"],["occur","происходить"],["take precedence over","иметь приоритет над"]],
    question:"Как передать мысль автора о том, где возникает смех?",
    choices:["Laughter often fits into pauses in speech.","Laughter always interrupts the middle of a sentence.","The audience only laughs after jokes."],correct:0,
    why:"Провайн сравнивает смех со знаками препинания. Often сохраняет меру уверенности."
  },
  {
    name:"Дружба",source:"How teens hang out and stay in touch with their closest friends, Reading, pp. 11–12",type:"Текст из задания на чтение",
    thesis:"Подростки общаются с близкими друзьями онлайн и при личных встречах. Мобильный интернет связан с более частым общением, а сообщения — самый популярный способ связи.",
    blocks:[
      ["A US survey found that many teenagers spend time online with their closest friend and also meet in person. Their meeting places include homes, neighbourhoods, cafés and shopping centres.","Опрос в США показал, что многие подростки проводят время с ближайшим другом онлайн и встречаются лично. Среди мест встреч — дома, окрестности, кафе и торговые центры.","Онлайн-общение и личные встречи сосуществуют."],
      ["Teenagers with mobile internet access reported more frequent contact with their closest friends than those without it. Online contact was also common among those who had already made friends on the internet.","Подростки с мобильным интернетом сообщали о более частом общении с ближайшими друзьями, чем те, у кого его не было. Общение онлайн также было распространено среди тех, кто уже знакомился в интернете.","В данных опроса мобильный интернет связан с частотой общения."],
      ["Texting was the most widely reported way of keeping in touch, followed by calls and social media. Some teenagers also mentioned video calls or email.","Чаще всего для общения называли переписку, затем звонки и социальные сети. Некоторые подростки также упомянули видеозвонки или электронную почту.","Сообщения лидируют, при этом способы общения разнообразны."]
    ],
    words:[["hang out","проводить время вместе"],["stay in touch","поддерживать связь"],["in person","лично"],["on a regular basis","регулярно"],["come out on top","занять первое место"]],
    question:"Как аккуратно передать результат опроса?",
    choices:["Mobile phones make all teenagers better friends.","Teenagers rarely meet their friends in real life.","Those with mobile internet reported more frequent contact."],correct:2,
    why:"Это результат опроса о частоте контакта. Из него нельзя вывести влияние на качество дружбы."
  }
];

const paraphrases = [
  {before:"The curriculum expands, leaving students less time to absorb what they are taught.",meaning:"Учебная программа расширяется. Ученик успевает усвоить меньше.",after:"As schools cover more material, pupils have less time to understand it fully.",hint:"Поставь причину первой: As schools …, pupils …",risk:"Сохрани связь между объёмом материала и временем на усвоение."},
  {before:"People get conditioned to conform to the norms.",meaning:"Люди привыкают подстраиваться под правила группы.",after:"People learn to follow the rules of the groups they belong to.",hint:"Используй learn to follow вместо get conditioned to conform.",risk:"Из сходного поведения ещё не следует, что убеждения одинаковые."},
  {before:"Operators face abandoned bikes and vandalism in dockless schemes.",meaning:"Прокат без станций сталкивается с брошенными велосипедами и порчей имущества.",after:"When bikes can be left outside stations, some are discarded or damaged.",hint:"Перестрой предложение: When bikes can be left …, some …",risk:"Some точнее, чем all или most."},
  {before:"Laughter seldom interrupts the structure of a phrase.",meaning:"Смех редко разрывает фразу.",after:"People usually laugh between phrases.",hint:"Передай seldom interrupts через usually … between.",risk:"Оставь степень частоты: usually, а не always."},
  {before:"Teens with mobile internet are more likely to be in frequent touch.",meaning:"Подростки с мобильным интернетом чаще поддерживают связь.",after:"Teenagers who can go online on their phones tend to contact their friends more often.",hint:"more likely → tend to; be in frequent touch → contact … more often.",risk:"Сохрани сравнение частоты. Не добавляй утверждение о качестве дружбы."},
  {before:"Novices, tourists and commuters use rental bicycles.",meaning:"Сервисом пользуются разные люди.",after:"Bike sharing appeals to a wide range of users.",hint:"Объедини примеры в одну категорию: a wide range of users.",risk:"Убирай перечисление, когда для смысла достаточно общей категории."},
  {before:"Giving teachers more discretion could lead to different standards across schools.",meaning:"Свобода учителей может вызвать различия в стандартах школ.",after:"If teachers have more control, educational standards may vary from school to school.",hint:"Разверни причину в условие If … и сохрани may.",risk:"Could и may передают возможность, а не неизбежный результат."}
];

const schoolModel = "The article ‘Weakness of the school system’ examines how an expanding curriculum affects the quality of education. It argues that covering too much material leaves pupils with little time to understand ideas deeply or develop creative and critical thinking. The pressure to achieve good exam results can also make teaching focus on passing tests. Some teachers suggest giving schools more freedom to adapt courses to their pupils’ needs. However, greater flexibility could lead to uneven standards between schools. The article also notes that extra work often becomes homework, leaving less time for social development, while schools are taking on some responsibilities previously held by families. Teaching fewer topics in greater depth is suggested as a possible solution. However, redesigning the curriculum would take time, and changing employment patterns favour knowledge across several fields. The author therefore expects any reform to proceed slowly and is uncertain whether it will improve education.";

const mock = {
  title:"Keeping School Libraries Open Later", author:"Maya Ellis", source:"Учебный текст, написанный для тренажёра",
  blocks:[
    ["Several schools are testing whether keeping their libraries open after lessons can make it easier for pupils to complete their schoolwork. The idea arose when teachers noticed that some students who understood the material in class still handed in incomplete assignments. For pupils who share a bedroom, look after younger siblings or have no reliable internet connection at home, finding a regular place to work can be difficult.","Несколько школ проверяют, помогает ли продлённая работа библиотеки выполнять задания. Учителя заметили, что некоторые ученики понимают материал, но сдают незаконченные работы. Дома бывает трудно регулярно заниматься: мешают общая комната, забота о младших и нестабильный интернет."],
    ["During a short trial, schools provided a quiet room, computers and basic help with planning assignments. Teachers said the room was especially useful to pupils who did not have these resources at home. More pupils began handing in work on time. However, the schools had not yet followed the participants for long enough to determine whether their grades had improved.","Во время короткого эксперимента школы открыли тихое помещение, дали доступ к компьютерам и помогали планировать задания. Особенно это пригодилось тем, у кого дома таких ресурсов не было. Работы стали чаще сдавать вовремя. Пока данных недостаточно, чтобы понять, улучшились ли оценки."],
    ["There were practical problems as well. Libraries needed staff in the afternoon, which added to costs. Some pupils could not stay because the last school bus left soon after lessons. Others said they preferred to do their work at home and were concerned that schools might eventually make the extra sessions compulsory.","Были и трудности. Дополнительные часы требуют сотрудников и обходятся дороже. Некоторые ученики не могли остаться из-за расписания автобусов. Другие предпочитали работать дома и опасались, что посещение станет обязательным."],
    ["The author recommends keeping the sessions optional and first testing them on a limited number of days. Schools could then compare who uses the service, whether it helps pupils submit work and whether access remains uneven. The results should inform any decision to expand the scheme.","Автор советует оставить посещение добровольным и сначала протестировать формат несколько дней в неделю. Затем школы могут проверить, кто пользуется библиотекой, помогает ли это сдавать работы и всем ли доступен формат. Данные помогут решить, стоит ли расширять программу."]
  ],
  words:[["hand in assignments","сдавать задания"],["short trial","короткий эксперимент"],["added to costs","увеличило расходы"],["compulsory","обязательный"],["remain uneven","оставаться неравномерным"]],
  model:"In ‘Keeping School Libraries Open Later’, Maya Ellis examines whether longer library hours help pupils complete their schoolwork. The trial addressed practical barriers at home, where some students lacked a quiet place to work or reliable internet access. Schools offered a study space, computers and help with organising assignments. More pupils submitted their work on time, although evidence about the effect on grades was still unavailable. Ellis also discusses practical limits. Keeping libraries open longer requires extra staff, and pupils who rely on early school buses may be unable to stay. Some students who prefer to work at home are concerned that attendance could become compulsory. The author therefore proposes offering the sessions voluntarily on a limited number of days. Schools could use this period to find out who can attend and whether more work is submitted before deciding if a wider programme would be worthwhile."
};
