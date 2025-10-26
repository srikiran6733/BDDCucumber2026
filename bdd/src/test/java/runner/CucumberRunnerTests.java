package runner;

import io.cucumber.testng.AbstractTestNGCucumberTests;
import io.cucumber.testng.CucumberOptions;

@CucumberOptions(tags = "", features = "src/test/resources/features",
        glue = "definitions",
        plugin = {"pretty",
                "html:target/cucumber-reports",
                "com.aventstack.chaintest.plugins.ChainTestCucumberListener:", })

public class CucumberRunnerTests extends AbstractTestNGCucumberTests {

}