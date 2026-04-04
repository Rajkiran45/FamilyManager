const APP_TITLE = "MERA FAMILY";
const APP_TAGLINE = "Family Connection, beautifully organized"

const SCREEN_CONTENT = [     {
        TITLE: "Join Your Family",
        HIGHLIGHT_WORD:"Family",
        HIGHTLIGHT_FROM:"TITLE",
        SUBTITLE:"Share your memories",
        DESCRIPTION:"A dedicated space to share your moments, status updates, and photoes with your loved ones"
    },
     {
        TITLE:"Smart Finances & Groceries",
        HIGHLIGHT_WORD:"& Groceries",
        HIGHTLIGHT_FROM:"TITLE",
        SUBTITLE:"Keep track of your regular tasks",
        IMAGE:require('../../assets/screens/screen_two_illustration.png'),
        DESCRIPTION:"Track shared expenses, manage family budgets, and keep your household groceries list, perfectly in sync"
    },
     {
        TITLE:"Mera Family",
        HIGHLIGHT_WORD:"connected",
        HIGHTLIGHT_FROM:"DESCRIPTION",
        SUBTITLE: "Everything you need to stay connected with your loved ones",
        DESCRIPTION:""
    }
]

export {
    APP_TAGLINE,
    APP_TITLE,
    SCREEN_CONTENT
}