const { Builder, By, WebElement } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");
const assert = require("assert");

describe("Test Blazedemo", function () {
  this.timeout(30000);
  let driver;

  beforeEach(async function () {
    const options = new chrome.Options();

    driver = await new Builder()
      .forBrowser("chrome")
      .setChromeOptions(options)
      .build();

    await driver.manage().setTimeouts({ implicit: 10000 });
  });

  afterEach(async function () {
    if (driver) {
      await driver.quit();
    }
  });

  it("Viagem Na Blazedemo", async function () {
    await driver.get("https://www.blazedemo.com/");

    let fromPort = await driver.findElement(By.name("fromPort"));
    await fromPort.sendKeys("Paris")

    let toPort = await driver.findElement(By.name("toPort"))
    await toPort.sendKeys("Buenos")

    await driver.findElement(By.className("btn-primary")).click();

    const handleElementRserva = await driver.findElement(By.tagName("h3")) 
    const handleReserva = await handleElementRserva.getText()

    assert(handleReserva, "Flights from Paris to Buenos Aires:")

    await driver.findElement(By.xpath("/html/body/div[2]/table/tbody/tr[1]/td[1]")).click();

    const handleElementPurchase = await driver.findElement(By.tagName("h2"))
    const handlePurchase = await handleElementPurchase.getText();

    assert(handlePurchase, "Your flight from TLV to SFO has been reserved.")

    await driver.findElement(By.name("inputName")).sendKeys("Begas")
    await driver.findElement(By.name("address")).sendKeys("icolo Bengo")
    await driver.findElement(By.name("city")).sendKeys("Bengo")
    await driver.findElement(By.name("state")).sendKeys("Bengo")
    await driver.findElement(By.name("zipCode")).sendKeys("1000")
    let handleElementCardType = await driver.findElement(By.name("cardType"))
    await handleElementCardType.sendKeys("American Express")
    await driver.findElement(By.name("creditCardNumber")).sendKeys("123456789")
    await driver.findElement(By.name("creditCardMonth")).sendKeys("12")
    await driver.findElement(By.name("creditCardYear")).sendKeys("2022")
    await driver.findElement(By.name("nameOnCard")).sendKeys("Begas")
    const handleRelembra = await driver.findElement(By.name("rememberMe"))
    await handleRelembra.click()

    await driver.findElement(By.className("btn-primary")).click()

    const hadleElementConfirma = await driver.findElement(By.tagName("h1"))
    const handleConfirma = await hadleElementConfirma.getText();

    assert(handleConfirma,"Thank you for your purchase today!")

  });
});