export const quizzes = [
  {
    id: 1,
    level: "simple",
    title: "Utilisateurs de France",
    prompt: "Trouvez les utilisateurs du pays France.",
    solutionText: "db.users.find({ country: 'France' })",
    explanation: "Un filtre de base sur un champ scalaire.",
    executable: {
      collection: "users",
      operation: "find",
      args: { filter: { country: "France" } }
    }
  },
  {
    id: 2,
    level: "simple",
    title: "Adultes uniquement",
    prompt: "Trouvez les utilisateurs avec un age superieur ou egal a 18.",
    solutionText: "db.users.find({ age: { $gte: 18 } })",
    explanation: "Utilise un operateur de comparaison dans un filtre.",
    executable: {
      collection: "users",
      operation: "find",
      args: { filter: { age: { $gte: 18 } } }
    }
  },
  {
    id: 3,
    level: "simple",
    title: "Selectionner les champs",
    prompt: "Retournez uniquement le nom et l'email pour tous les utilisateurs.",
    solutionText: "db.users.find({}, { name: 1, email: 1, _id: 0 })",
    explanation: "La projection limite les champs en sortie.",
    executable: {
      collection: "users",
      operation: "find",
      args: { filter: {}, projection: { name: 1, email: 1, _id: 0 } }
    }
  },
  {
    id: 4,
    level: "simple",
    title: "Trier par score descendant",
    prompt: "Listez les utilisateurs tries par score en ordre decroissant.",
    solutionText: "db.users.find({}).sort({ score: -1 })",
    explanation: "sort({ field: -1 }) trie en ordre decroissant.",
    executable: {
      collection: "users",
      operation: "find",
      args: { filter: {}, sort: { score: -1 } }
    }
  },
  {
    id: 5,
    level: "simple",
    title: "Top 5 des lecons",
    prompt: "Obtenez les 5 meilleures lecons par difficulte.",
    solutionText: "db.lessons.find({}).sort({ difficulty: -1 }).limit(5)",
    explanation: "Combine le tri et la limite.",
    executable: {
      collection: "lessons",
      operation: "find",
      args: { filter: {}, sort: { difficulty: -1 }, limit: 5 }
    }
  },
  {
    id: 6,
    level: "simple",
    title: "Compter les lecons pour debutants",
    prompt: "Comptez les lecons ou le niveau est debutant.",
    solutionText: "db.lessons.countDocuments({ level: 'beginner' })",
    explanation: "countDocuments compte les enregistrements correspondants.",
    executable: {
      collection: "lessons",
      operation: "countDocuments",
      args: { filter: { level: "beginner" } }
    }
  },
  {
    id: 7,
    level: "simple",
    title: "Pays distincts",
    prompt: "Obtenez les pays distincts de la collection utilisateurs.",
    solutionText: "db.users.distinct('country')",
    explanation: "distinct retourne les valeurs uniques d'un champ.",
    executable: {
      collection: "users",
      operation: "distinct",
      args: { field: "country", filter: {} }
    }
  },
  {
    id: 8,
    level: "simple",
    title: "Recherche par expression reguliere",
    prompt: "Trouvez les utilisateurs dont le nom commence par A.",
    solutionText: "db.users.find({ name: { $regex: '^A' } })",
    explanation: "Les expressions regulieres peuvent etre utilisees dans les filtres.",
    executable: {
      collection: "users",
      operation: "find",
      args: { filter: { name: { $regex: "^A" } } }
    }
  },
  {
    id: 9,
    level: "intermediate",
    title: "Tentatives completees",
    prompt: "Trouvez les tentatives avec le statut complete et le score > 80.",
    solutionText: "db.attempts.find({ status: 'completed', score: { $gt: 80 } })",
    explanation: "Conditions multiples dans un seul filtre.",
    executable: {
      collection: "attempts",
      operation: "find",
      args: { filter: { status: "completed", score: { $gt: 80 } } }
    }
  },
  {
    id: 10,
    level: "intermediate",
    title: "Tentatives recentes",
    prompt: "Obtenez les tentatives triees par createdAt en ordre decroissant et limitees a 10.",
    solutionText: "db.attempts.find({}).sort({ createdAt: -1 }).limit(10)",
    explanation: "Un motif de requete de recence classique.",
    executable: {
      collection: "attempts",
      operation: "find",
      args: { filter: {}, sort: { createdAt: -1 }, limit: 10 }
    }
  },
  {
    id: 11,
    level: "intermediate",
    title: "Lecons avec etiquettes",
    prompt: "Trouvez les lecons qui contiennent l'etiquette aggregation.",
    solutionText: "db.lessons.find({ tags: 'aggregation' })",
    explanation: "La correspondance du tableau contient une valeur.",
    executable: {
      collection: "lessons",
      operation: "find",
      args: { filter: { tags: "aggregation" } }
    }
  },
  {
    id: 12,
    level: "intermediate",
    title: "Utilisateurs de FR ou ES",
    prompt: "Trouvez les utilisateurs de France ou d'Espagne.",
    solutionText: "db.users.find({ country: { $in: ['France', 'Spain'] } })",
    explanation: "Utilisez $in pour un OU a un champ sur plusieurs valeurs.",
    executable: {
      collection: "users",
      operation: "find",
      args: { filter: { country: { $in: ["France", "Spain"] } } }
    }
  },
  {
    id: 13,
    level: "intermediate",
    title: "Projection avec champ imbrique",
    prompt: "Afficher le nom de l'utilisateur et stats.streak uniquement.",
    solutionText: "db.users.find({}, { name: 1, 'stats.streak': 1, _id: 0 })",
    explanation: "La notation pointee fonctionne dans les projections.",
    executable: {
      collection: "users",
      operation: "find",
      args: { filter: {}, projection: { name: 1, "stats.streak": 1, _id: 0 } }
    }
  },
  {
    id: 14,
    level: "intermediate",
    title: "Tentatives par lecon",
    prompt: "Comptez les tentatives pour lessonId L001.",
    solutionText: "db.attempts.countDocuments({ lessonId: 'L001' })",
    explanation: "Comptage par egalite sur un champ de clé etrangere.",
    executable: {
      collection: "attempts",
      operation: "countDocuments",
      args: { filter: { lessonId: "L001" } }
    }
  },
  {
    id: 15,
    level: "intermediate",
    title: "Niveaux de lecon distincts",
    prompt: "Obtenez les valeurs de niveau distinctes des lecons.",
    solutionText: "db.lessons.distinct('level')",
    explanation: "Distinct est utile pour alimenter les filtres dans l'interface utilisateur.",
    executable: {
      collection: "lessons",
      operation: "distinct",
      args: { field: "level", filter: {} }
    }
  },
  {
    id: 16,
    level: "advanced",
    title: "Score moyen par lecon",
    prompt: "Agregez le score moyen des tentatives par lecon.",
    solutionText: "db.attempts.aggregate([{ $group: { _id: '$lessonId', avgScore: { $avg: '$score' } } }])",
    explanation: "$group construit des agregats par lecon.",
    executable: {
      collection: "attempts",
      operation: "aggregate",
      args: {
        pipeline: [
          { $group: { _id: "$lessonId", avgScore: { $avg: "$score" } } },
          { $sort: { avgScore: -1 } }
        ]
      }
    }
  },
  {
    id: 17,
    level: "advanced",
    title: "Tentatives par utilisateur",
    prompt: "Comptez combien de tentatives chaque utilisateur a faites.",
    solutionText: "db.attempts.aggregate([{ $group: { _id: '$userId', totalAttempts: { $sum: 1 } } }])",
    explanation: "$sum: 1 compte les documents par groupe.",
    executable: {
      collection: "attempts",
      operation: "aggregate",
      args: {
        pipeline: [
          { $group: { _id: "$userId", totalAttempts: { $sum: 1 } } },
          { $sort: { totalAttempts: -1 } }
        ]
      }
    }
  },
  {
    id: 18,
    level: "advanced",
    title: "Joindre les utilisateurs et les tentatives",
    prompt: "Joignez les utilisateurs avec leurs tentatives en utilisant $lookup.",
    solutionText: "db.users.aggregate([{ $lookup: { from: 'attempts', localField: 'userId', foreignField: 'userId', as: 'attempts' } }])",
    explanation: "$lookup enrichit les documents d'une autre collection.",
    executable: {
      collection: "users",
      operation: "aggregate",
      args: {
        pipeline: [
          {
            $lookup: {
              from: "attempts",
              localField: "userId",
              foreignField: "userId",
              as: "attempts"
            }
          },
          { $project: { userId: 1, name: 1, attemptsCount: { $size: "$attempts" }, _id: 0 } }
        ]
      }
    }
  },
  {
    id: 19,
    level: "advanced",
    title: "Deplier les etiquettes de lecon",
    prompt: "Etendez les etiquettes et comptez l'utilisation par etiquette.",
    solutionText: "db.lessons.aggregate([{ $unwind: '$tags' }, { $group: { _id: '$tags', total: { $sum: 1 } } }])",
    explanation: "$unwind transforme les valeurs de tableau en lignes.",
    executable: {
      collection: "lessons",
      operation: "aggregate",
      args: {
        pipeline: [
          { $unwind: "$tags" },
          { $group: { _id: "$tags", total: { $sum: 1 } } },
          { $sort: { total: -1 } }
        ]
      }
    }
  },
  {
    id: 20,
    level: "advanced",
    title: "Agregation de filtre",
    prompt: "Score moyen par utilisateur mais seulement les tentatives completees.",
    solutionText: "db.attempts.aggregate([{ $match: { status: 'completed' } }, { $group: { _id: '$userId', avgScore: { $avg: '$score' } } }])",
    explanation: "$match avant $group reduit les lignes traitees.",
    executable: {
      collection: "attempts",
      operation: "aggregate",
      args: {
        pipeline: [
          { $match: { status: "completed" } },
          { $group: { _id: "$userId", avgScore: { $avg: "$score" } } },
          { $sort: { avgScore: -1 } }
        ]
      }
    }
  },
  {
    id: 21,
    level: "advanced",
    title: "Meilleurs utilisateurs par serie",
    prompt: "Trouvez les 5 meilleurs utilisateurs par stats.streak.",
    solutionText: "db.users.find({}).sort({ 'stats.streak': -1 }).limit(5)",
    explanation: "Tri sur un champ imbrique avec la notation pointee.",
    executable: {
      collection: "users",
      operation: "find",
      args: { filter: {}, sort: { "stats.streak": -1 }, limit: 5 }
    }
  },
  {
    id: 22,
    level: "complex",
    title: "Tableau de bord multi-etapes",
    prompt: "Construisez un classement par tentatives completees et score moyen.",
    solutionText: "db.attempts.aggregate([{ $match: { status: 'completed' } }, { $group: { _id: '$userId', completed: { $sum: 1 }, avgScore: { $avg: '$score' } } }, { $sort: { completed: -1, avgScore: -1 } }])",
    explanation: "Combine le filtrage, le regroupement et le tri multi-champs.",
    executable: {
      collection: "attempts",
      operation: "aggregate",
      args: {
        pipeline: [
          { $match: { status: "completed" } },
          { $group: { _id: "$userId", completed: { $sum: 1 }, avgScore: { $avg: "$score" } } },
          { $sort: { completed: -1, avgScore: -1 } },
          { $limit: 10 }
        ]
      }
    }
  },
  {
    id: 23,
    level: "complex",
    title: "Joindre et projeter de facon concise",
    prompt: "Listez les utilisateurs avec le nombre de tentatives completees uniquement.",
    solutionText: "db.users.aggregate([{ $lookup: { from: 'attempts', localField: 'userId', foreignField: 'userId', as: 'attempts' } }, { $project: { name: 1, completedAttempts: { $size: { $filter: { input: '$attempts', as: 'a', cond: { $eq: ['$$a.status', 'completed'] } } } } } }])",
    explanation: "$filter a l'interieur de $project calcule la taille du tableau conditionnel.",
    executable: {
      collection: "users",
      operation: "aggregate",
      args: {
        pipeline: [
          {
            $lookup: {
              from: "attempts",
              localField: "userId",
              foreignField: "userId",
              as: "attempts"
            }
          },
          {
            $project: {
              _id: 0,
              userId: 1,
              name: 1,
              completedAttempts: {
                $size: {
                  $filter: {
                    input: "$attempts",
                    as: "a",
                    cond: { $eq: ["$$a.status", "completed"] }
                  }
                }
              }
            }
          },
          { $sort: { completedAttempts: -1 } }
        ]
      }
    }
  },
  {
    id: 24,
    level: "complex",
    title: "Regroupement des scores",
    prompt: "Regroupez les tentatives en godets de scores (0-49, 50-69, 70-89, 90+).",
    solutionText: "db.attempts.aggregate([{ $bucket: { groupBy: '$score', boundaries: [0,50,70,90,101], default: 'other', output: { total: { $sum: 1 } } } }])",
    explanation: "$bucket cree des plages de scores personnalisees.",
    executable: {
      collection: "attempts",
      operation: "aggregate",
      args: {
        pipeline: [
          {
            $bucket: {
              groupBy: "$score",
              boundaries: [0, 50, 70, 90, 101],
              default: "other",
              output: { total: { $sum: 1 } }
            }
          }
        ]
      }
    }
  },
  {
    id: 25,
    level: "complex",
    title: "Tableau de bord a facettes",
    prompt: "Creez un tableau de bord en une seule requete avec decompte, score moyen et meilleures lecons.",
    solutionText: "db.attempts.aggregate([{ $facet: { totals: [{ $count: 'attempts' }], average: [{ $group: { _id: null, avg: { $avg: '$score' } } }], topLessons: [{ $group: { _id: '$lessonId', total: { $sum: 1 } } }, { $sort: { total: -1 } }, { $limit: 5 }] } }])",
    explanation: "$facet execute plusieurs sous-pipelines en parallele.",
    executable: {
      collection: "attempts",
      operation: "aggregate",
      args: {
        pipeline: [
          {
            $facet: {
              totals: [{ $count: "attempts" }],
              average: [{ $group: { _id: null, avg: { $avg: "$score" } } }],
              topLessons: [
                { $group: { _id: "$lessonId", total: { $sum: 1 } } },
                { $sort: { total: -1 } },
                { $limit: 5 }
              ]
            }
          }
        ]
      }
    }
  },
  {
    id: 26,
    level: "complex",
    title: "Classement par fenetre",
    prompt: "Classez les utilisateurs par score moyen en utilisant $setWindowFields.",
    solutionText: "db.attempts.aggregate([{ $group: { _id: '$userId', avgScore: { $avg: '$score' } } }, { $setWindowFields: { sortBy: { avgScore: -1 }, output: { rank: { $rank: {} } } } }])",
    explanation: "Les fonctions de fenetre fournissent un classement de type SQL.",
    executable: {
      collection: "attempts",
      operation: "aggregate",
      args: {
        pipeline: [
          { $group: { _id: "$userId", avgScore: { $avg: "$score" } } },
          {
            $setWindowFields: {
              sortBy: { avgScore: -1 },
              output: { rank: { $rank: {} } }
            }
          },
          { $limit: 10 }
        ]
      }
    }
  },
  {
    id: 27,
    level: "complex",
    title: "Truncature de date",
    prompt: "Comptez les tentatives par jour en utilisant $dateTrunc.",
    solutionText: "db.attempts.aggregate([{ $group: { _id: { $dateTrunc: { date: '$createdAt', unit: 'day' } }, total: { $sum: 1 } } }])",
    explanation: "$dateTrunc normalise datetime en godets.",
    executable: {
      collection: "attempts",
      operation: "aggregate",
      args: {
        pipeline: [
          {
            $group: {
              _id: { $dateTrunc: { date: "$createdAt", unit: "day" } },
              total: { $sum: 1 }
            }
          },
          { $sort: { _id: 1 } }
        ]
      }
    }
  },
  {
    id: 28,
    level: "complex",
    title: "Projection conditionnelle avancee",
    prompt: "Projetez les utilisateurs avec un drapeau premium boolean a partir du score >= 900.",
    solutionText: "db.users.aggregate([{ $project: { name: 1, score: 1, isPremium: { $gte: ['$score', 900] } } }])",
    explanation: "$project peut calculer les booleens a partir d'expressions.",
    executable: {
      collection: "users",
      operation: "aggregate",
      args: {
        pipeline: [
          {
            $project: {
              _id: 0,
              userId: 1,
              name: 1,
              score: 1,
              isPremium: { $gte: ["$score", 900] }
            }
          }
        ]
      }
    }
  },
  {
    id: 29,
    level: "complex",
    title: "Detecter les utilisateurs inactifs",
    prompt: "Trouvez les utilisateurs sans tentatives en utilisant $lookup et $match.",
    solutionText: "db.users.aggregate([{ $lookup: { from: 'attempts', localField: 'userId', foreignField: 'userId', as: 'attempts' } }, { $match: { attempts: { $size: 0 } } }])",
    explanation: "La verification de la taille du tableau peut identifier les relations manquantes.",
    executable: {
      collection: "users",
      operation: "aggregate",
      args: {
        pipeline: [
          {
            $lookup: {
              from: "attempts",
              localField: "userId",
              foreignField: "userId",
              as: "attempts"
            }
          },
          { $match: { attempts: { $size: 0 } } },
          { $project: { _id: 0, userId: 1, name: 1 } }
        ]
      }
    }
  },
  {
    id: 30,
    level: "complex",
    title: "Ratio de completion du cours",
    prompt: "Calculez le ratio de completion par cours en utilisant les tentatives et les lecons.",
    solutionText: "db.attempts.aggregate([{ $lookup: { from: 'lessons', localField: 'lessonId', foreignField: 'lessonId', as: 'lesson' } }, { $unwind: '$lesson' }, { $group: { _id: '$lesson.courseId', completed: { $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] } }, total: { $sum: 1 } } }, { $project: { ratio: { $divide: ['$completed', '$total'] } } }])",
    explanation: "Cela combine la jointure, le comptage conditionnel et le calcul du ratio.",
    executable: {
      collection: "attempts",
      operation: "aggregate",
      args: {
        pipeline: [
          {
            $lookup: {
              from: "lessons",
              localField: "lessonId",
              foreignField: "lessonId",
              as: "lesson"
            }
          },
          { $unwind: "$lesson" },
          {
            $group: {
              _id: "$lesson.courseId",
              completed: {
                $sum: {
                  $cond: [{ $eq: ["$status", "completed"] }, 1, 0]
                }
              },
              total: { $sum: 1 }
            }
          },
          {
            $project: {
              _id: 0,
              courseId: "$_id",
              completed: 1,
              total: 1,
              ratio: {
                $cond: [
                  { $eq: ["$total", 0] },
                  0,
                  { $divide: ["$completed", "$total"] }
                ]
              }
            }
          },
          { $sort: { ratio: -1 } }
        ]
      }
    }
  },
  {
    id: 31,
    level: "qcm-fondamentaux",
    title: "QCM 1 - Definition de MongoDB",
    prompt:
      "Qu'est-ce que MongoDB ? A) Un systeme de fichiers B) Une base SQL C) Une base NoSQL D) Une base Access.",
    solutionText: "C",
    explanation: "MongoDB est une base de donnees NoSQL orientee document.",
    executable: {
      collection: "users",
      operation: "find",
      args: { filter: {}, limit: 3 }
    }
  },
  {
    id: 32,
    level: "qcm-fondamentaux",
    title: "QCM 2 - Creer une base de donnees",
    prompt:
      "Comment creer une base de donnees dans MongoDB ? A) use my_database B) new my_database C) create my_database D) Aucune.",
    solutionText: "A",
    explanation: "La commande use my_database selectionne ou cree la base au premier insert.",
    executable: {
      collection: "users",
      operation: "find",
      args: { filter: {}, limit: 3 }
    }
  },
  {
    id: 33,
    level: "qcm-fondamentaux",
    title: "QCM 3 - Pas NoSQL",
    prompt:
      "Lequel n'est pas une base NoSQL ? A) Cassandra B) MongoDB C) Microsoft SQL Server D) Aucune.",
    solutionText: "C",
    explanation: "Microsoft SQL Server est une base relationnelle (SQL), pas NoSQL.",
    executable: {
      collection: "users",
      operation: "find",
      args: { filter: {}, limit: 3 }
    }
  },
  {
    id: 34,
    level: "qcm-fondamentaux",
    title: "QCM 4 - Types de base NoSQL",
    prompt:
      "Lequel est un type de base NoSQL ? A) Cassandra B) MongoDB C) JSON D) Les deux A et B.",
    solutionText: "D",
    explanation: "Cassandra et MongoDB sont des bases NoSQL; JSON est un format de donnees.",
    executable: {
      collection: "users",
      operation: "find",
      args: { filter: {}, limit: 3 }
    }
  },
  {
    id: 35,
    level: "qcm-fondamentaux",
    title: "QCM 5 - Format pris en charge",
    prompt:
      "Quel format est pris en charge par MongoDB ? A) XML B) BSON C) SQL D) Toutes les reponses.",
    solutionText: "B",
    explanation: "MongoDB stocke les documents en BSON (Binary JSON).",
    executable: {
      collection: "users",
      operation: "find",
      args: { filter: {}, limit: 3 }
    }
  },
  {
    id: 36,
    level: "qcm-fondamentaux",
    title: "QCM 6 - Base de donnees documentaire",
    prompt:
      "MongoDB est une base de donnees _________ offrant performance et scalabilite. A) Cle-valeur B) Graphe C) Orientee document D) Toutes.",
    solutionText: "C",
    explanation: "MongoDB est principalement une base orientee document.",
    executable: {
      collection: "users",
      operation: "find",
      args: { filter: {}, limit: 3 }
    }
  },
  {
    id: 37,
    level: "qcm-fondamentaux",
    title: "QCM 7 - Premier champ",
    prompt:
      "Quel champ est toujours present en premier dans un document MongoDB ? A) id_ B) _id C) id D) Aucun.",
    solutionText: "B",
    explanation: "Le champ _id est obligatoire et identifie de maniere unique un document.",
    executable: {
      collection: "users",
      operation: "find",
      args: { filter: {}, limit: 3 }
    }
  },
  {
    id: 38,
    level: "qcm-fondamentaux",
    title: "QCM 9 - Collection",
    prompt:
      "Dans MongoDB, une collection est un groupe de _________. A) Bases de donnees B) Documents connexes C) Schema D) Rows.",
    solutionText: "B",
    explanation: "Une collection regroupe des documents lies logiquement.",
    executable: {
      collection: "users",
      operation: "find",
      args: { filter: {}, limit: 3 }
    }
  },
  {
    id: 39,
    level: "qcm-fondamentaux",
    title: "QCM 10 - Document",
    prompt:
      "Qu'est-ce qu'un document dans MongoDB ? A) Une table SQL B) Un enregistrement JSON/BSON C) Un index D) Un schema fixe.",
    solutionText: "B",
    explanation: "Un document MongoDB est une structure de donnees de type objet stockee en BSON.",
    executable: {
      collection: "users",
      operation: "find",
      args: { filter: {}, limit: 3 }
    }
  }
];
