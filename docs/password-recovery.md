# Supabase password recovery

Deploy the account pages before changing the hosted email template. In Authentication → URL Configuration, keep the Site URL as `https://cbiat.org` and allow both exact redirect URLs:

- `https://cbiat.org/es/cuenta/nueva-contrasena`
- `https://cbiat.org/en/cuenta/nueva-contrasena`

In Authentication → Email Templates → Reset Password, use the following link in the HTML body. This template supports requests from either language and defaults to Spanish for dashboard requests.

```html
<a href="{{ .SiteURL }}/{{ if eq .RedirectTo "https://cbiat.org/en/cuenta/nueva-contrasena" }}en{{ else }}es{{ end }}/cuenta/nueva-contrasena#token_hash={{ .TokenHash }}">Restablecer contraseña / Reset password</a>
```

The fragment keeps the recovery credential out of the initial HTTP request. Opening the link does not consume it. The form verifies the credential with Supabase when submitted. Use a fresh email after changing the template.

Test with a dedicated account: request one email from the site and another from the dashboard. For each, open the link in another browser, save a new password, and verify that the new password works and the previous one fails. Reopen the used link and confirm that submitting it offers a fresh link.
