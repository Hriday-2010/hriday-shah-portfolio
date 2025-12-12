import {
    FaPython, FaJava, FaJs, FaGitAlt, FaRProject, FaDatabase, FaChartLine
} from "react-icons/fa";
import {
    SiCplusplus, SiMongodb, SiPostgresql, SiTensorflow,
    SiPandas, SiNumpy, SiTableau, SiPytorch, SiJulia
} from "react-icons/si";

export const codingLanguages = [
    { name: "Python", icon: FaPython, color: "#3776AB" },
    { name: "R", icon: FaRProject, color: "#276DC3" },
    { name: "SQL", icon: FaDatabase, color: "#4479A1" },
    { name: "SAS", icon: FaChartLine, color: "#007AC2" },
    // { name: "Julia", icon: SiJulia, color: "#9558B2" },
    { name: "Pandas", icon: SiPandas, color: "#150458" },
    { name: "NumPy", icon: SiNumpy, color: "#013243" },
    { name: "PyTorch", icon: SiPytorch, color: "#EE4C2C" },
    { name: "Tableau", icon: SiTableau, color: "#E97627" },
    { name: "JavaScript", icon: FaJs, color: "#F7DF1E" },
    { name: "C++", icon: SiCplusplus, color: "#00599C" },
    { name: "Java", icon: FaJava, color: "#007396" },
    { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
    { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
    { name: "Git", icon: FaGitAlt, color: "#F05032" },
    { name: "TensorFlow", icon: SiTensorflow, color: "#FF6F00" }
];

export const certifications = [
    {
        title: "IBM Certified Professional Data Scientist",
        issuer: "IBM",
        date: "2024",
        description:
            "Comprehensive certification covering data science foundations, statistical modeling, machine learning, and applied analytics.",
        link: "#",
    },
    {
        title: "Financial Markets with Honors",
        issuer: "Yale University",
        date: "2023",
        description:
            "Mastered market mechanisms, financial instruments, trading psychology, and risk frameworks under Prof. Robert Shiller.",
        link: "#",
    },
    {
        title: "Finance & Quantitative Modeling Specialization",
        issuer: "Wharton School, University of Pennsylvania",
        date: "2023",
        description:
            "Covered time value of money, discounted cash flow, sensitivity analysis, and quantitative valuation frameworks.",
        link: "#",
    },
    {
        title: "Trading Strategies in Emerging Markets",
        issuer: "Indian School of Business (ISB)",
        date: "2023",
        description:
            "Learned statistical arbitrage, momentum strategies, and risk-adjusted trading models for developing markets.",
        link: "#",
    },
    {
        title: "Machine Learning Certification",
        issuer: "Boston IT",
        date: "2023",
        description:
            "Hands-on training in ML algorithms, predictive modeling, and deployment workflows.",
        link: "#",
    },
    {
        title: "GRE — Score: 328",
        issuer: "ETS",
        date: "2024",
        description:
            "High quantitative reasoning performance, demonstrating strong mathematical and analytical ability.",
        link: "#",
    },
    {
        title: "IELTS — Band 8",
        issuer: "British Council / IDP",
        date: "2024",
        description:
            "Demonstrated advanced English proficiency in academic and professional communication.",
        link: "#",
    },
    {
        title: "CFA Level I Candidate",
        issuer: "CFA Institute",
        date: "2025",
        description:
            "Covering quantitative methods, portfolio management, ethics, and financial analysis.",
        link: "#",
    },
    {
        title: "British Airways Data Science Job Simulation",
        issuer: "Forage",
        date: "2023",
        description:
            "Completed a real-world dataset simulation to analyze customer behavior, build predictive insights, and optimize business decisions.",
        link: "#",
    },
];

