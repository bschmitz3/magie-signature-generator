export const SIGNATURE_TEMPLATE = `<table cellpadding="0" cellspacing="0" border="0" style="
  font-family: 'Segoe UI', Arial, Helvetica, sans-serif;
  font-size: 12px;
  color: #444444;
  line-height: 1.4;
  border-collapse: collapse;
">
  <tr>
    <!-- LOGO -->
    <td style="
      vertical-align: middle;
      width: 150px;
      text-align: center;
    ">
      <img
        src="https://i.ibb.co/tp96rvc3/logo-magie-horizontal-black.png"
        alt="Magie"
        width="90"
        style="display: inline-block; border: 0; outline: none; height: auto;"
      />
    </td>

    <!-- SEPARADOR + DADOS -->
    <td style="
      vertical-align: middle;
      padding: 12px 16px 12px 20px;
      border-left: 2px solid #d4d4d4;
      white-space: nowrap;
    ">
      <!-- Nome -->
      <span style="
        display: block;
        font-family: 'Segoe UI', Arial, Helvetica, sans-serif;
        font-size: 14px;
        font-weight: 700;
        color: #333333;
        line-height: 1.2;
      ">{NOME}</span>

      <!-- Cargo -->
      <span style="
        display: block;
        font-family: 'Segoe UI', Arial, Helvetica, sans-serif;
        font-size: 12px;
        font-weight: 400;
        color: #888888;
        line-height: 1.2;
        padding-top: 2px;
        padding-bottom: 10px;
      ">{CARGO}</span>

      <!-- Telefone -->
      <table cellpadding="0" cellspacing="0" border="0" style="margin-bottom: 3px;">
        <tr>
          <td style="vertical-align: middle; padding-right: 6px; line-height: 0;">
            <img src="https://i.ibb.co/xSyq4GYV/mobile.png" alt="" width="12" height="12" style="display: block; border: 0;" />
          </td>
          <td style="vertical-align: middle; white-space: nowrap;">
            <a href="{WHATSAPP_LINK}" target="_blank" style="
              font-family: 'Segoe UI', Arial, Helvetica, sans-serif;
              font-size: 12px;
              color: #555555;
              text-decoration: none;
              line-height: 1.4;
            ">{TELEFONE}</a>
          </td>
        </tr>
      </table>

      <!-- Email -->
      <table cellpadding="0" cellspacing="0" border="0" style="margin-bottom: 3px;">
        <tr>
          <td style="vertical-align: middle; padding-right: 6px; line-height: 0;">
            <img src="https://i.ibb.co/Qxh02vJ/email.png" alt="" width="12" height="12" style="display: block; border: 0;" />
          </td>
          <td style="vertical-align: middle; white-space: nowrap;">
            <a href="{EMAIL_LINK}" style="
              font-family: 'Segoe UI', Arial, Helvetica, sans-serif;
              font-size: 12px;
              color: #555555;
              text-decoration: none;
              line-height: 1.4;
            ">{EMAIL}</a>
          </td>
        </tr>
      </table>

      <!-- Website -->
      <table cellpadding="0" cellspacing="0" border="0">
        <tr>
          <td style="vertical-align: middle; padding-right: 6px; line-height: 0;">
            <img src="https://i.ibb.co/LDSDvMtW/web.png" alt="" width="12" height="12" style="display: block; border: 0;" />
          </td>
          <td style="vertical-align: middle; white-space: nowrap;">
            <a href="https://www.magie.com.br" target="_blank" style="
              font-family: 'Segoe UI', Arial, Helvetica, sans-serif;
              font-size: 12px;
              color: #555555;
              text-decoration: none;
              line-height: 1.4;
            ">www.magie.com.br</a>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>`
