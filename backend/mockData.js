// Realistic mock data breach records, modeled on the shape of real HIBP breach data
// Used only when MOCK_MODE=true, so the app can be demoed without a paid HIBP key
// Array of fake breach records, so we can test the whole app without paying for a real HIBP key yet

module.exports = [
    {
        Name: "Adobe",
        Domain: "adobe.com",
        BreachDate: "2013-10-04",
        DataClasses: ["Email addresses", "Password hints", "Passwords", "Usernames"],
        Description: "In 2013, 153 million Adobe accounts were exposed, including encrypted passwords and plain-text password hints."
    },
    {
        Name: "LinkedIn",
        Domain: "linkedin.com",
        BreachDate: "2012-05-05",
        DataClasses: ["Email addresses", "Password hints", "Passwords", "Usernames"],
        Description: "In 2012, LinkedIn exposed the hashed passwords of 164 million accounts, later sold online in 2016."
    },
    {
        Name: "FaceBook",
        Domain: "facebook.com",
        BreachDate: "2023-10-01",
        DataClasses: ["Email addresses", "Password hints", "Passwords", "Usernames"],
        Description: " A contractor data breach in October 2023 leaked 200,000 Facebook Marketplace user records, followed by reports of millions of two-factor authentication (2FA) codes being compromised due to third-party routing vulnerabilities."
    },
    {
        Name: "Canva",
        Domain: "canva.com",
        BreachDate: "2019-05-24",
        DataClasses: ["Email addresses", "Password hints", "Passwords", "Usernames"],
        Description: "137 million Canva accounts were exposed in 2019, including names, usernames, and bcrypt-hashed passwords."    
    }
];

