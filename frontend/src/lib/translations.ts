export type Locale = "en" | "fr";

export const translations = {
  en: {
    // Sidebar
    "nav.dashboard": "Dashboard",
    "nav.languages": "Languages",
    "nav.notes": "Notes",
    "nav.profile": "Profile",
    "nav.logout": "Log out",

    // Landing page
    "landing.title": "Master Programming,",
    "landing.titleHighlight": "One Language at a Time",
    "landing.subtitle":
      "An interactive learning platform with structured lessons, hands-on exercises, and real code execution. Start your journey today.",
    "landing.cta": "Start Learning Free",
    "landing.signin": "Sign In",
    "landing.getStarted": "Get Started",
    "landing.features": "Everything you need to learn coding",
    "landing.featuresSubtitle":
      "Our platform provides a complete learning experience with tools designed for effective programming education.",
    "landing.feat.lessons": "Structured Lessons",
    "landing.feat.lessonsDesc":
      "Progressive learning paths from basics to advanced topics in each language.",
    "landing.feat.coding": "Hands-On Coding",
    "landing.feat.codingDesc":
      "Write and run real code directly in your browser with our Monaco editor.",
    "landing.feat.isolated": "Isolated Execution",
    "landing.feat.isolatedDesc":
      "Code runs in secure Docker containers for each supported language.",
    "landing.feat.progress": "Track Progress",
    "landing.feat.progressDesc":
      "Monitor your advancement across languages, lessons, and exercises.",
    "landing.feat.exercises": "Practice Exercises",
    "landing.feat.exercisesDesc":
      "Quizzes, coding challenges, and output prediction exercises.",
    "landing.feat.notes": "Personal Notes",
    "landing.feat.notesDesc":
      "Take rich notes with formatting as you learn. Linked to each language.",
    "landing.ctaSection": "Ready to start coding?",
    "landing.ctaSectionDesc":
      "Join CodeLearn and master programming languages through hands-on practice.",
    "landing.ctaButton": "Create Free Account",
    "landing.supportedLangs": "languages supported",

    // Auth
    "auth.login": "Sign in to CodeLearn",
    "auth.loginBtn": "Sign In",
    "auth.register": "Create your account",
    "auth.registerBtn": "Create Account",
    "auth.email": "Email address",
    "auth.password": "Password",
    "auth.username": "Username",
    "auth.noAccount": "Don't have an account?",
    "auth.hasAccount": "Already have an account?",
    "auth.signUp": "Sign up",
    "auth.signIn": "Sign in",

    // Dashboard
    "dashboard.welcome": "Welcome back",
    "dashboard.subtitle": "Continue your learning journey",
    "dashboard.lessonsCompleted": "Lessons Completed",
    "dashboard.exercisesSolved": "Exercises Solved",
    "dashboard.languages": "Languages",
    "dashboard.notes": "Notes Taken",
    "dashboard.continueLearn": "Continue Learning",
    "dashboard.noProgress": "Start learning a language to see your progress!",
    "dashboard.recentActivity": "Recent Activity",
    "dashboard.noActivity": "Complete some lessons to see your activity here!",
    "dashboard.completed": "Completed",
    "dashboard.viewAll": "View all languages",

    // Languages
    "languages.title": "Programming Languages",
    "languages.subtitle": "Choose a language to start learning",
    "languages.lessons": "lessons",
    "languages.beginner": "Beginner",
    "languages.intermediate": "Intermediate",
    "languages.advanced": "Advanced",
    "languages.startLearning": "Start Learning",
    "languages.continue": "Continue",
    "languages.progress": "progress",
    "languages.useCases": "Use Cases",
    "languages.strengths": "Strengths",

    // Lessons
    "lesson.theory": "Theory",
    "lesson.exercises": "Exercises",
    "lesson.playground": "Playground",
    "lesson.nextLesson": "Next Lesson",
    "lesson.backToLessons": "Back to lessons",
    "lesson.exercise": "Exercise",
    "lesson.of": "of",

    // Exercises
    "exercise.submit": "Submit",
    "exercise.run": "Run Code",
    "exercise.correct": "Correct!",
    "exercise.incorrect": "Incorrect",
    "exercise.tryAgain": "Try again",
    "exercise.solved": "Solved",
    "exercise.yourAnswer": "Your answer",
    "exercise.fillBlank": "Fill in the blank",
    "exercise.predictOutput": "Predict the output",

    // Notes
    "notes.title": "My Notes",
    "notes.new": "New Note",
    "notes.search": "Search notes...",
    "notes.allLanguages": "All Languages",
    "notes.noNotes": "No notes yet",
    "notes.noNotesDesc": "Create your first note to start organizing your learning!",
    "notes.save": "Save",
    "notes.delete": "Delete",
    "notes.untitled": "Untitled Note",

    // Profile
    "profile.title": "Profile",
    "profile.memberSince": "Member since",
    "profile.stats": "Statistics",
    "profile.lessonsCompleted": "Lessons Completed",
    "profile.exercisesSolved": "Exercises Solved",
    "profile.notesTaken": "Notes Taken",
    "profile.languageProgress": "Language Progress",
    "profile.recentActivity": "Recent Activity",
    "profile.noActivity": "No recent activity",

    // General
    "general.loading": "Loading...",
    "general.error": "Something went wrong",
    "general.retry": "Retry",
    "general.save": "Save",
    "general.cancel": "Cancel",
    "general.delete": "Delete",
    "general.edit": "Edit",
    "general.close": "Close",
  },
  fr: {
    // Sidebar
    "nav.dashboard": "Tableau de bord",
    "nav.languages": "Langages",
    "nav.notes": "Notes",
    "nav.profile": "Profil",
    "nav.logout": "Déconnexion",

    // Landing page
    "landing.title": "Maîtrisez la programmation,",
    "landing.titleHighlight": "un langage à la fois",
    "landing.subtitle":
      "Une plateforme d'apprentissage interactive avec des leçons structurées, des exercices pratiques et de l'exécution de code en temps réel. Commencez votre parcours aujourd'hui.",
    "landing.cta": "Commencer gratuitement",
    "landing.signin": "Connexion",
    "landing.getStarted": "Commencer",
    "landing.features": "Tout ce qu'il faut pour apprendre à coder",
    "landing.featuresSubtitle":
      "Notre plateforme offre une expérience d'apprentissage complète avec des outils conçus pour un enseignement efficace de la programmation.",
    "landing.feat.lessons": "Leçons structurées",
    "landing.feat.lessonsDesc":
      "Des parcours d'apprentissage progressifs, des bases aux sujets avancés dans chaque langage.",
    "landing.feat.coding": "Code pratique",
    "landing.feat.codingDesc":
      "Écrivez et exécutez du vrai code directement dans votre navigateur avec notre éditeur Monaco.",
    "landing.feat.isolated": "Exécution isolée",
    "landing.feat.isolatedDesc":
      "Le code s'exécute dans des conteneurs Docker sécurisés pour chaque langage.",
    "landing.feat.progress": "Suivi de progression",
    "landing.feat.progressDesc":
      "Suivez votre progression à travers les langages, les leçons et les exercices.",
    "landing.feat.exercises": "Exercices pratiques",
    "landing.feat.exercisesDesc":
      "Quiz, défis de code et exercices de prédiction de sorties.",
    "landing.feat.notes": "Notes personnelles",
    "landing.feat.notesDesc":
      "Prenez des notes enrichies avec mise en forme pendant votre apprentissage.",
    "landing.ctaSection": "Prêt à commencer à coder ?",
    "landing.ctaSectionDesc":
      "Rejoignez CodeLearn et maîtrisez les langages de programmation par la pratique.",
    "landing.ctaButton": "Créer un compte gratuit",
    "landing.supportedLangs": "langages supportés",

    // Auth
    "auth.login": "Connectez-vous à CodeLearn",
    "auth.loginBtn": "Se connecter",
    "auth.register": "Créez votre compte",
    "auth.registerBtn": "Créer un compte",
    "auth.email": "Adresse email",
    "auth.password": "Mot de passe",
    "auth.username": "Nom d'utilisateur",
    "auth.noAccount": "Pas encore de compte ?",
    "auth.hasAccount": "Vous avez déjà un compte ?",
    "auth.signUp": "S'inscrire",
    "auth.signIn": "Se connecter",

    // Dashboard
    "dashboard.welcome": "Bon retour",
    "dashboard.subtitle": "Continuez votre parcours d'apprentissage",
    "dashboard.lessonsCompleted": "Leçons terminées",
    "dashboard.exercisesSolved": "Exercices résolus",
    "dashboard.languages": "Langages",
    "dashboard.notes": "Notes prises",
    "dashboard.continueLearn": "Continuer l'apprentissage",
    "dashboard.noProgress":
      "Commencez à apprendre un langage pour voir votre progression !",
    "dashboard.recentActivity": "Activité récente",
    "dashboard.noActivity":
      "Terminez des leçons pour voir votre activité ici !",
    "dashboard.completed": "Terminé",
    "dashboard.viewAll": "Voir tous les langages",

    // Languages
    "languages.title": "Langages de programmation",
    "languages.subtitle": "Choisissez un langage pour commencer",
    "languages.lessons": "leçons",
    "languages.beginner": "Débutant",
    "languages.intermediate": "Intermédiaire",
    "languages.advanced": "Avancé",
    "languages.startLearning": "Commencer",
    "languages.continue": "Continuer",
    "languages.progress": "progression",
    "languages.useCases": "Cas d'usage",
    "languages.strengths": "Points forts",

    // Lessons
    "lesson.theory": "Théorie",
    "lesson.exercises": "Exercices",
    "lesson.playground": "Bac à sable",
    "lesson.nextLesson": "Leçon suivante",
    "lesson.backToLessons": "Retour aux leçons",
    "lesson.exercise": "Exercice",
    "lesson.of": "sur",

    // Exercises
    "exercise.submit": "Soumettre",
    "exercise.run": "Exécuter",
    "exercise.correct": "Correct !",
    "exercise.incorrect": "Incorrect",
    "exercise.tryAgain": "Réessayer",
    "exercise.solved": "Résolu",
    "exercise.yourAnswer": "Votre réponse",
    "exercise.fillBlank": "Complétez le blanc",
    "exercise.predictOutput": "Prédisez la sortie",

    // Notes
    "notes.title": "Mes Notes",
    "notes.new": "Nouvelle note",
    "notes.search": "Rechercher des notes...",
    "notes.allLanguages": "Tous les langages",
    "notes.noNotes": "Aucune note pour le moment",
    "notes.noNotesDesc":
      "Créez votre première note pour organiser votre apprentissage !",
    "notes.save": "Enregistrer",
    "notes.delete": "Supprimer",
    "notes.untitled": "Note sans titre",

    // Profile
    "profile.title": "Profil",
    "profile.memberSince": "Membre depuis",
    "profile.stats": "Statistiques",
    "profile.lessonsCompleted": "Leçons terminées",
    "profile.exercisesSolved": "Exercices résolus",
    "profile.notesTaken": "Notes prises",
    "profile.languageProgress": "Progression par langage",
    "profile.recentActivity": "Activité récente",
    "profile.noActivity": "Aucune activité récente",

    // General
    "general.loading": "Chargement...",
    "general.error": "Quelque chose s'est mal passé",
    "general.retry": "Réessayer",
    "general.save": "Enregistrer",
    "general.cancel": "Annuler",
    "general.delete": "Supprimer",
    "general.edit": "Modifier",
    "general.close": "Fermer",
  },
} as const;

export type TranslationKey = keyof typeof translations.en;
