interface AccessControl {
    permissions: {
        read: string[];     // רשימת שדות לקריאה
        write: string[];    // רשימת שדות לכתיבה
        admin: string[];    // שדות לגישה מלאה
    };
    roles: {
        user: Permissions[];
        premium: Permissions[];
        admin: Permissions[];
    }
}