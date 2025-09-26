import email from "infra/email.js";
import orchestrator from "tests/orchestrator";

beforeAll(async () => {
  await orchestrator.waitForAllServices;
});
describe("infra/email.js", () => {
  test("send()", async () => {
    await orchestrator.deleteAllEmails();

    await email.send({
      from: "CloneTabNew <contato@clonetab.com.br>",
      to: "contato@curso.dev",
      subject: "Teste de assunto",
      text: "Test de corpo",
    });
    await email.send({
      from: "CloneTabNew <contato2@clonetab.com.br>",
      to: "contato2@curso.dev",
      subject: "Ultimo email",
      text: "Test de corpo, ultimo email",
    });

    const lastEmail = await orchestrator.getLastEmail();
    console.log(lastEmail);

    expect(lastEmail.sender).toBe("<contato2@clonetab.com.br>");
    expect(lastEmail.recipients[0]).toBe("<contato2@curso.dev>");
    expect(lastEmail.subject).toBe("Ultimo email");
    expect(lastEmail.text).toBe("Test de corpo, ultimo email\n");
  });
});
