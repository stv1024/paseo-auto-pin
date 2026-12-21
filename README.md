# Auto-Pin for Paseo

Automatically pin new [Paseo](https://paseo.sh) workspaces, with exceptions for individual projects.

Keep everyday work near the top of your sidebar and leave experiments unpinned.
Auto-Pin runs in the background, even when its panel is closed.

![A newly created workspace automatically appears in the Pinned section of the Paseo sidebar.](docs/demo.gif)

Create a workspace. Auto-Pin moves it into **Pinned** automatically.
[Watch the original video](docs/demo.mp4).

[![Auto-Pin promo: watch the 17-second video](promo/poster.png)](promo/auto-pin-promo.mp4)

A 17-second overview of automatic pinning, project rules, and installation.

## Install

Requires **Paseo 0.16 or later**. For Paseo 0.13 to 0.15, install Auto-Pin 0.6.0;
for Paseo 0.11 and 0.12, Auto-Pin 0.5.2; for Paseo 0.9.1 to 0.10.x, Auto-Pin 0.4.2
(see [Update](#update)).

Install the reviewed version from the
[official plugin registry](https://paseo.sh/plugins/stv1024/auto-pin):

```bash
paseo plugin add stv1024/auto-pin
```

You can also install directly from npm or GitHub:

```bash
paseo plugin install npm:paseo-auto-pin@0.7.0
paseo plugin install https://github.com/stv1024/paseo-auto-pin
```

The registry can lag behind npm for a few days while each new version is reviewed.

The **Auto-Pin** row in the sidebar header shows the default switch. Click the
switch to turn auto-pin on or off. Click the row to open the panel with project
rules. Auto-Pin starts on for all new workspaces.

## Choose what gets pinned

The **Pin new workspaces by default** switch sets the behavior for projects
without an override. Each project has three choices:

| Rule | What happens when you create a workspace |
| --- | --- |
| **Follow default** | Uses the current default switch. |
| **Always** | Pins it, even when the default is off. |
| **Never** | Leaves it unpinned, even when the default is on. |

For example, set your main project to **Always**, experiments to **Never**, and
leave everything else on **Follow default**.

Projects appear automatically from Paseo. You can search by name or folder path.
Rules apply to new workspaces belonging to that project, including worktrees.

### A few things to know

- Changes save automatically and are shared by clients connected to the same daemon.
  A change on one client shows on the others at once.
- Rules only affect workspaces created afterward. Existing pins stay as they are.
- Restoring an archived workspace does not pin it again.
- Auto-Pin never removes a pin. You can still pin or unpin workspaces yourself.
- **Always** and **Never** override the default switch. To pause the entire plugin,
  disable it in Paseo's plugin settings.

In the Command Center, use **Auto-Pin: Toggle Default** for a quick change, or
**Auto-Pin: Open Panel** to manage project rules. If the open workspace belongs to
a project, set its rule directly with **Auto-Pin: Always Pin This Project**,
**Auto-Pin: Never Pin This Project**, or **Auto-Pin: This Project Follows Default**.
Workspaces without a project follow the default switch. Project commands have
no effect in these workspaces.

The panel, the sidebar switch, and the commands follow Paseo's app language
(**Settings → General → Language**). Simplified Chinese is translated; other
languages show English. A language change applies at once, without a reload.

## Update

For an installation from the registry, npm, or Git:

```bash
paseo plugin update auto-pin --check
paseo plugin update auto-pin
```

Updating keeps your default and your project rules. Auto-Pin 0.7 moves them
from `plugin-data/auto-pin.json` into Paseo's plugin settings the first time a
Paseo app connects, then deletes the old file.

Auto-Pin **0.7.0** has been integration-tested with Paseo **0.16.1**. Future
versions are allowed, but compatibility still depends on Paseo keeping the APIs
this plugin uses. Paseo 0.15 and earlier reject the 0.7 manifest. For Paseo 0.13
to 0.15, use Auto-Pin 0.6.0, which has the same features:

```bash
paseo plugin install npm:paseo-auto-pin@0.6.0
```

For Paseo 0.11 and 0.12, use Auto-Pin 0.5.2, which has the same features
in English only:

```bash
paseo plugin install npm:paseo-auto-pin@0.5.2
```

Auto-Pin 0.5 requires Paseo 0.11 or later. For Paseo 0.9.1 to 0.10.x, use
Auto-Pin 0.4.2:

```bash
paseo plugin install npm:paseo-auto-pin@0.4.2
```

Auto-Pin 0.4.0 is restricted to Paseo 0.9.1–0.9.x.
For Paseo 0.8, use Auto-Pin 0.2.0; for Paseo 0.7, use 0.1.0.

## Need a hand?

If a new workspace is not pinned, check its project rule and the default switch.

For errors or unexpected behavior, [open an issue](https://github.com/stv1024/paseo-auto-pin/issues).
Include your Paseo and Auto-Pin versions, the rule you selected, and what happened.
Logs are available with `paseo plugin logs auto-pin`; remove private paths before
sharing them.

Have a workflow this does not cover? Describe it in an issue. A concrete example
helps decide what to build next.

[Share your workflow in the Paseo community discussion](https://github.com/getpaseo/paseo/discussions/5346).

[What's changed](CHANGELOG.md) · [Development](docs/development.md) · [Community post and demo guide](docs/community.md)

Built by Stephen Zhou · [Follow on X](https://x.com/stv1024) · [More Paseo plugins](https://paseo.sh/plugins/stv1024)

## License

[MIT](LICENSE)
