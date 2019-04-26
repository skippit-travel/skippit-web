export default class FileUtils {

    static SIZE_THUMBNAIL  = 160;
    static SIZE_SMALL      = 320;
    static SIZE_MEDIUM     = 960;
    static SIZE_LARGE      = 1440;

    static getImageUrl = (filename, size) => `/images/${filename.split("", 3).join("/")}/${filename}-${size}.jpg`;

    static getDocUrl = (filename) => `/docs/${filename.split("", 3).join("/")}/${filename}.pdf`;
}