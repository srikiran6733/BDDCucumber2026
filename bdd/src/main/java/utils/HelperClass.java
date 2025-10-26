package utils;

import java.time.Duration;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.openqa.selenium.chrome.ChromeOptions;

public class HelperClass {
    private static HelperClass helperClass;
    public static ThreadLocal<WebDriver> driver = new ThreadLocal<>(); // ✅ ThreadLocal per scenario
    private static WebDriverWait wait;
    public final static int TIMEOUT = 10;

    private HelperClass() {
        ChromeOptions options = new ChromeOptions();
        options.addArguments("--start-maximized");
        driver.set(new ChromeDriver(options));  // ✅ Set in ThreadLocal
        driver.get().manage().timeouts().implicitlyWait(Duration.ofSeconds(TIMEOUT));
    }

    public static void openPage(String url) {
        if (driver.get() == null) {
            setUpDriver(); // ✅ Initialize if null
        }
        driver.get().get(url);
    }

    public static WebDriver getDriver() {
        if (driver.get() == null) {
            setUpDriver();
        }
        return driver.get();
    }

    public static synchronized void setUpDriver() { // ✅ Synchronized
        if (helperClass == null) {
            helperClass = new HelperClass();
        }
    }

    public static void tearDown() {
        if (driver.get() != null) {
            driver.get().quit();
            driver.remove(); // ✅ Remove from ThreadLocal
        }
        helperClass = null;
    }
}
