# Remote Debian Discord Bot: Auto-Deploy & Restart Solutions

**Session ID:** ses_422e00c8fffe9ta1mSIkzRIoGI
**Created:** 20.01.2026, 21:36:57
**Updated:** 20.01.2026, 21:38:48

---

## User

I've got a debian home server where I'd like to host this discord bot. But I don't feel like logging in via ssh every time i make a change to pull the changes and restart it. What are the common solutions to this problem?

---

## Assistant (Plan · big-pickle · 6.6s)



I'll help you explore common solutions for automated deployment and management of your Discord bot on a Debian home server. Let me research the best approaches for this scenario.

```
Tool: websearch

**Input:**
```json
{
  "query": "discord bot automated deployment debian home server git pull restart solutions 2026",
  "numResults": 8
}
```
**Output:**
```
Title: Is there a way to automatically pull from my git repo and restart my ...
Published Date: 2023-05-13T00:00:00.000Z
URL: https://stackoverflow.com/questions/76241559/is-there-a-way-to-automatically-pull-from-my-git-repo-and-restart-my-discord-bot
Text: python - Is there a way to automatically pull from my git repo and restart my discord bot - Stack Overflow
[Skip to main content] 
[] 
[Stack Overflow] 
1. [About] 
2. Products
3. [For Teams] 
1. [Stack InternalImplement a knowledge platform layer to power your enterprise and AI tools.] 
2. [Stack Data LicensingGet access to top-class technical expertise with trusted &amp; attributed content.] 
3. [Stack AdsConnect your brand to the world’s most trusted technologist communities.] 
4. [ReleasesKeep up-to-date on features we add to Stack Overflow and Stack Internal.] 
5. [About the company] [Visit the blog] 
Loading…
##### Collectives™ on Stack Overflow
Find centralized, trusted content and collaborate around the technologies you use most.
[Learn more about Collectives] 
**Stack Internal**
Knowledge at work
Bring the best of human thought and AI automation together at your work.
[Explore Stack Internal] 
# [Is there a way to automatically pull from my git repo and restart my di

Title: How to Auto Restart Discord Bot After GitHub Changes (2025)
Author: Cybrancee
Published Date: 2025-10-26T00:00:00.000Z
URL: https://www.youtube.com/watch?v=bTB28-Ge-vc
Text: In this video, we explain how you can automatically restart your Discord Bot after pushing changes to Git!\n\n🌐 Knowledge Base Guide:\nhttps://cybrancee.com/learn/knowledge...\n\n🌐 Website Links:\nWebsite: https://cybrancee.com/\nGame Server Hosting: https://cybrancee.com/game-server-hos...\nMinecraft Server Hosting: https://cybrancee.com/games/minecraft...\n\n🔗 Social Media Links:\nDiscord:   / discord  \nReddit:   / cybrancee_hosting  \nFacebook:   / cybrancee  \nX:   / cybrancee
| view_count: 113 views | short_view_count: 113 views | num_likes: 3 likes | num_subscribers: 581 | duration: 2 minutes 10 seconds

Title: Implementing a Continuous Delivery Pipeline for my Discord Bot ...
Published Date: 2021-07-04T00:00:00.000Z
URL: https://codeofconnor.com/implementing-a-continuous-delivery-pipeline-for-my-discord-bot-with-github-actions-podman-and-systemd/
Text: Implementing a Continuous Delivery Pipeline for my Discord Bot with GitHub Actions, podman, and systemd | Code of Connor
# [Implementing a Continuous Delivery Pipeline for my Discord Bot with GitHub Actions, podman, and systemd] 
July 4, 2021
I&rsquo;ve been having a lot of fun lately refining a weekend project I started a few months ago. I basically threw this bot over the wall back in early April. About a month ago, I started getting serious about learning the Go programming language, so I thought I&rsquo;d just revisit my Discord bot with a more &ldquo;learned&rdquo; eye and find ways to polish it up a bit.
[Popple] is a Discord bot that I made for myself and my friends, and it has been my playground for practicing everything I was learning in a project with an extremely small blast radius. Actually, the blast radius is both small and sympathetic, since most of my friends in that server are software developers too; so it was easy to laugh about whatever bugs that had made it i

Title: Setting up auto-restart using systemd on Linux 
Author: 
URL: https://docs.discord.red/en/stable/autostart_systemd.html
Text: Setting up auto-restart using systemd on Linux &mdash; Red - Discord Bot 3.5.22 documentation
* [] 
* Setting up auto-restart using systemd on Linux
* [Edit on GitHub] 
# Setting up auto-restart using systemd on Linux[] 
Note
This guide is for setting up systemd on a Linux environment. This guide assumes that you already have a working Red instance.
## Creating the service file[] 
In order to create the service file, you will first need to know two things, your Linux`username`and your Python`path`
First, your Linux`username`can be fetched with the following command:
```
whoami
```
Next, your python`path`can be fetched with the following commands:
```
# If redbot is installed in a venvsource\~/redenv/bin/activate/usr/bin/whichpython
```
Then create the new service file:
`sudonano/etc/systemd/system/red&#64;.service`
Paste the following in the file, and replace all instances of`username`with the Linux username you retrieved above, and`path`with the python path you retrieved above.
```
[Unit]
Description=%I redbot
After=multi-user.target
After=network-online.target
Wants=network-online.target
[Serv

Title: Setting up auto-restart using systemd on Linux — Red
Author: 
Published Date: 2025-01-01T00:00:00.000Z
URL: https://docs.discord.red/en/latest/autostart_systemd.html
Text: - Setting up auto-restart using systemd on Linux
- [Edit on GitHub] 

# Setting up auto-restart using systemd on Linux [] 

Note

This guide is for setting up systemd on a Linux environment. This guide assumes that you already have a working Red instance.

## Creating the service file [] 

In order to create the service file, you will first need to know two things, your Linux `username` and your Python `path`

First, your Linux `username` can be fetched with the following command:

```
whoami
```

Next, your python `path` can be fetched with the following commands:

```
# If redbot is installed in a venv
source~/redenv/bin/activate
/usr/bin/whichpython
```

Then create the new service file:

`sudo nano /etc/systemd/system/red@.service`

Paste the following in the file, and replace all instances of `username` with the Linux username you retrieved above, and `path` with the python path you retrieved above.

```
[Unit]
Description=%I redbot
After=multi-user.target
After=network-online.target
Wants=network-online.target

[Service]
ExecStart=path -O -m red

Title: How to setup a systemctl service for running your bot on a linux system
Author: comhad
Published Date: 2022-12-15T00:00:00.000Z
URL: https://gist.github.com/comhad/de830d6d1b7ae1f165b925492e79eac8
Text: [Skip to content] 

Search Gists

Search Gists

[Sign in] [Sign up] 

You signed in with another tab or window. Reload to refresh your session.You signed out in another tab or window. Reload to refresh your session.You switched accounts on another tab or window. Reload to refresh your session.Dismiss alert

{{ message }}

Instantly share code, notes, and snippets.

[![@comhad]] 

# [comhad] / **[mybot.service] **

Last active
April 8, 2025 15:56

Show Gist options

- [Download ZIP] 

- [Star9(9)] You must be signed in to star a gist
- [Fork1(1)] You must be signed in to fork a gist

- Embed







- Embed
Embed this gist in your website.
- Share
Copy sharable link for this gist.
- Clone via HTTPS
Clone using the web URL.
- [Learn more about clone URLs] 

Clone this repository at &lt;script src=&quot;https://gist.github.com/comhad/de830d6d1b7ae1f165b925492e79eac8.js&quot;&gt;&lt;/script&gt;

- Save comhad/de830d6d1b7ae1f165b925492e79eac8 to your computer and use it in GitHub Desktop.

Embed

- Embed
Embed this gist in your 

Title: PM2 - Deployment
Author: 
Published Date: 2025-09-05T00:00:00.000Z
URL: https://pm2.keymetrics.io/docs/usage/deployment
Text: PM2 - Deployment
# Deployment
## Deployment System
PM2 features a simple but powerful deployment system that allows to provision and update applications in production environment. This is great when you want to deploy applications on a baremetal server in one or many servers at once.
```
`&gt;pm2 deploy &lt;&lt;configuration\_file&gt;&gt; &lt;&lt;environment&gt;&gt; &lt;&lt;command&gt;Commands:
setup run remote setup commands
update update deploy to the latest release
revert[n] revert to[n]th last deployment or 1
curr[ent] output current release commit
prev[ious] output previous release commitexec|run &lt;cmd&gt; execute the given &lt;cmd&gt;
list list previous deploy commits[ref] deploy to[ref], the"ref"setting, or latest tag`
```
### Deployment Configuration
To configure the deployment system, add a`deploy`attribute to the Application Configuration File:
```
`module.exports={apps:[{script:'api.js',},{script:'worker.js'}],// Deployment Configurationdeploy:{production:{"user":"ubuntu","host":["192.168.0.13","192.168.0.14","192.168.0.15"],"ref":"origin/master","repo":"git@github.com:Username/reposit

Title: xxRockOnxx/discord-github-bot: Manage GitHub Issues Without ...
Author: xxRockOnxx
URL: https://github.com/xxRockOnxx/discord-github-bot
Text: GitHub - xxRockOnxx/discord-github-bot: Manage GitHub Issues Without Leaving Discord
[Skip to content] 
## Navigation Menu
Toggle navigation
[] 
[Sign in] 
Appearance settings
Search or jump to...
# Search code, repositories, users, issues, pull requests...
 
Search
Clear
[Search syntax tips] 
# Provide feedback
 
We read every piece of feedback, and take your input very seriously.
Include my email address so I can be contacted
CancelSubmit feedback
# Saved searches
## Use saved searches to filter your results more quickly
 
Name
Query
To see all available qualifiers, see our[documentation].
CancelCreate saved search
[Sign in] 
[Sign up] 
Appearance settings
Resetting focus
You signed in with another tab or window.[Reload] to refresh your session.You signed out in another tab or window.[Reload] to refresh your session.You switched accounts on another tab or window.[Reload] to refresh your session.Dismiss alert
{{ message }}
[xxRockOnxx] /**[discord-github-bot] **Public
* [Notifications] You must be signed in to change notification settings
* [Fork0] 
* [Star0] 
Manage GitHub Issues


```
```

---

## Assistant (Plan · big-pickle · 5.3s)



```
Tool: websearch

**Input:**
```json
{
  "query": "git hooks auto deploy pull restart service linux debian 2026",
  "numResults": 8
}
```
**Output:**
```
Title: Complete Guide: Automating Deployment with GitHub Webhooks, Nginx, and Shell Scripts
Author: Udara Dananjaya
Published Date: 2025-10-27T00:00:00.000Z
URL: https://dev.to/udara_dananjaya/complete-guide-automating-deployment-with-github-webhooks-nginx-and-shell-scripts-gp0
Text: Complete Guide: Automating Deployment with GitHub Webhooks, Nginx, and Shell Scripts - DEV Community
[Skip to content] 
Navigation menu[![DEV Community]] 
Search[Powered by AlgoliaSearch] 
[Log in] [Create account] 
## DEV Community
Close
![] Add reaction
![] Like![] Unicorn![] Exploding Head![] Raised Hands![] Fire
Jump to CommentsSaveBoost
More...
Copy linkCopy link
Copied to Clipboard
[Share to X] [Share to LinkedIn] [Share to Facebook] [Share to Mastodon] 
[Share Post via...] [Report Abuse] 
[![Udara Dananjaya]] 
[Udara Dananjaya] 
Posted onOct 27, 2025
![]![]![]![]![] 
# Complete Guide: Automating Deployment with GitHub Webhooks, Nginx, and Shell Scripts
[#automation] [#tutorial] [#github] [#devops] 
In this guide, we will walk through how to set up an automated deployment system for your project hosted on GitHub. By leveraging**GitHub webhooks**,**nginx**,**curl**,**shell scripts**, and**systemd**, we will create a deployment pipeline that aut

Title: Git Hooks - Easily deploy code via git push - SSD Nodes
Author: Vippy The VPS
Published Date: 2025-05-18T00:00:00.000Z
URL: https://ssdnodes.com/blog/git-hooks-deploy
Text: Git Hooks - Easily deploy code via git push - SSD Nodes
[Power Up Your Projects With 25% OFF!Holiday Savings Disappear In:] 
Days
Hours
Minutes
Seconds
![ssd nodes hosting provider] 
Apr 08, 2021
10 min read
# Git Hooks &#8212; Easily deploy code via git push
* [DevOps &amp; Coding] 
* [Tutorials] 
![Profile Photo] 
Written by
##### Vippy The VPS
##### Share it on:
[![facebook logo]] [![twitter logo]] [![linkedin logo]] 
The best way to get into any field is to start with a problem statement, and then learn the necessary concepts as you try and solve that problem. The same is true with DevOps and today we will start with a very simple problem and craft a very rudimentary solution for it.
## Goal: Deploying code to remote server via git push
Let's say you have a website hosted on a VPS, and you have a local copy of its source code on your laptop. As your needs change, you will inevitably want to make some changes to the website. If you are using git to track changes to your source code, you can use another functionality of`git`called`git hooks`to push y

Title: Howto: automated deployment process with git hooks
Published Date: 2022-01-29T00:00:00.000Z
URL: https://processwire.com/talk/topic/26688-howto-automated-deployment-process-with-git-hooks/
Text: Howto: automated deployment process with git hooks - Dev Talk - ProcessWire Support Forums[Jump to content] 
* * * [Existing user? Sign In**] 
#### Sign In
* * * Remember meNot recommended on shared computers
* Sign In
[Forgot your password?] 
* [Sign Up] 
* [Home] 
* [Forums] 
* [Dev Talk] 
* [**] 
* [**] 
* * [**] 
# Howto: automated deployment process with git hooks
[![gebeer]] 
**By[gebeer] **
January 29, 2022in[Dev Talk] 
[**Share] 
[**https://processwire.com/talk/topic/26688-howto-automated-deployment-process-with-git-hooks/] 
* [**] 
* [**] 
* [**] 
* [**] 
* [**] 
More sharing options...
[Followers7] 
## Recommended Posts
[![gebeer]] [![Hero Member]] 
### [gebeer] 
[PostedJanuary 29, 2022] 
### **[gebeer] **
* [![gebeer]]![Hero Member] 
* Members
* * [**1.5k] 
* **1,820
* LocationThailand
* [**] 
PostedJanuary 29, 2022
Hi all,
I got inspired to writing this little tutorial by[@FireWire] 's[post]. We are using the same deployment workflow that he mentions for all new projects. I tried different approaches in the past, also 

Title: How To Use Git Hooks To Automate Development and ...
Published Date: 2022-03-09T00:00:00.000Z
URL: https://www.digitalocean.com/community/tutorials/how-to-use-git-hooks-to-automate-development-and-deployment-tasks
Text: How To Use Git Hooks To Automate Development and Deployment Tasks | DigitalOcean
[DigitalOcean
] 
* Log in
* Log in to:
* [Community] 
* [DigitalOcean] 
* Sign up
* Sign up for:
* [Community] 
* [DigitalOcean] 
## Report this
What is the reason for this report?
This undefined is spam
This undefined is offensive
This undefined is off-topic
This undefined is other
Submit
[Tutorial] 
# How To Use Git Hooks To Automate Development and Deployment Tasks
Updated on March 10, 2022
[] [] [] [] 
[Ubuntu] 
[Git] 
![Tony Tran]![Justin Ellingwood] 
By[Tony Tran] and[Justin Ellingwood] 
![How To Use Git Hooks To Automate Development and Deployment Tasks] 
Table of contents
Popular topics
### [Introduction] [] 
Version control has become a central requirement for modern software development. It allows projects to safely track changes and enable reversions, integrity checking, and collaboration among other benefits.
Through the use of a “hooks” system, git allows developers and administrators to extend functionality by sp

Title: olipo186/Git-Auto-Deploy
Author: olipo186
URL: https://github.com/olipo186/Git-Auto-Deploy
Text: [Skip to content] 

You signed in with another tab or window. Reload to refresh your session.You signed out in another tab or window. Reload to refresh your session.You switched accounts on another tab or window. Reload to refresh your session.Dismiss alert

[olipo186] / **[Git-Auto-Deploy] ** Public

- [Notifications] You must be signed in to change notification settings
- [Fork\
221] 
- [Star\
1.4k] 


Deploy your GitHub, GitLab or Bitbucket projects automatically on Git push events or webhooks using this small HTTP server written in Python. Continuous deployment in it's most simple form.

[olipo186.github.io/Git-Auto-Deploy/] 

### License

[View license] 

[1.4k\
stars] [221\
forks] [Branches] [Tags] [Activity] 

[Star] 

[Notifications] You must be signed in to change notification settings

# olipo186/Git-Auto-Deploy

master

[Branches] [Tags] 

Go to file

Code

Open more actions menu

## Folders and files

| Name | Name | Last commit message | Last commit date |
| --- | --- | --- | --- |
| ## Latest commit ## History [483 Commits] |
| [.github/workflows] | [.github/workflows] |
| [docker] | [docker] |
| [docs] | [docs] 

Title: Automatically deploy your site when you push the main branch
Author: Kevin Renskers
Published Date: 2024-10-23T00:00:00.000Z
URL: https://www.loopwerk.io/articles/2024/auto-deploying/
Text: # Automatically deploy your site when you push the main branch

October 23, 2024836 words, posted in [deployment], [django], [howto], [python] and [workflow] 

When I [setup my own Debian server back in 2023] I didn’t really have a good way to automatically deploy my site. Instead I’d have to SSH into the server, go into the right folder, and execute a script that would pull the changes, run the migrations and restart the service. Something like this, for my Django backend:

#### /home/example/api.example.com/deploy.sh

```
git pull
poetry install --with prod --sync
poetry run ./manage.py migrate
sudo /usr/sbin/service api.example.com restart
```

Obviously this isn’t ideal, and a far cry from the usability of something like Heroku, where you just push a git branch and it gets deployed. So I wanted to replicate the same kind of workflow, but on my own VPS, without resorting to big complex tools to get the job done.

Turns out that this is pretty simple using GitHub’s webhooks. If you have an endpoint that can be POSTed to by GitHub whe

Title: Webhook to auto-deploy on git push to Github
Author: Raunak Ramakrishnan
Published Date: 2020-05-25T00:00:00.000Z
URL: https://dev.to/rrampage/webhook-to-auto-deploy-on-git-push-to-github-330i
Text: Webhook to auto-deploy on git push to Github - DEV Community
[Skip to content] 
Navigation menu[![DEV Community]] 
Search[Powered by AlgoliaSearch] 
[Log in] [Create account] 
## DEV Community
Close
![] Add reaction
![] Like![] Unicorn![] Exploding Head![] Raised Hands![] Fire
Jump to CommentsSaveBoost
More...
Copy linkCopy link
Copied to Clipboard
[Share to X] [Share to LinkedIn] [Share to Facebook] [Share to Mastodon] 
[Share Post via...] [Report Abuse] 
[![Raunak Ramakrishnan]] 
[Raunak Ramakrishnan] 
Posted onMay 25, 2020
![]![]![]![]![] 
# Webhook to auto-deploy on git push to Github
[#git] [#productivity] [#linux] [#bash] 
## [] What is a webhook?
A[webhook] is an endpoint on your server which allows you to execute a particular task. Webhooks are usually triggered by some event. A good use-case for a webhook is running tests on a dedicated test server or deploying your latest`master`branch to staging/production.
[Github] /[Gitlab] / Bitbucket allow you to specify a webhook URL in your repository settings. Github triggers

Title: linux - Git - Automatic pulling in server
Author: 3615_Internet3615_Internet 11511 silver badge1414 bronze badges
Published Date: 2018-01-20T20:37:08.597Z
URL: https://stackoverflow.com/questions/43540495/git-automatic-pulling-in-server
Text: 2024 Developer survey is here and we would like to hear from you!
[Take the 2024 Developer Survey] 

##### Collectives™ on Stack Overflow

Find centralized, trusted content and collaborate around the technologies you use most.

[Learn more about Collectives] 

**Teams**

Q&A for work

Connect and share knowledge within a single location that is structured and easy to search.

[Learn more about Teams] 

Get early access and see previews of new features.

[Learn more about Labs] 

# [Git - Automatic pulling in server] 

[Ask Question] 

Asked7 years, 2 months ago

Modified [7 years, 1 month ago] 

Viewed
3k times

1

I'm desperately trying to prepare a correct environment for a new project. We plan to work locally with Xampp with my team and then push everything on a testing server, so I've started to learn git and its specificities.

When I try to push everything is ok, but then I want my server to automatically pull the updated files where it was cloned. So I created a post-update fi


```
```

---

## Assistant (Plan · big-pickle · 6.9s)



```
Tool: websearch

**Input:**
```json
{
  "query": "GitHub Actions self-hosted runner discord bot auto deploy debian 2026",
  "numResults": 8
}
```
**Output:**
```
Title: Actions for Discord - GitHub Marketplace
URL: https://github.com/marketplace/actions/actions-for-discord
Text: Actions for Discord ·Actions ·GitHub Marketplace ·GitHub
[Skip to content] 
## Navigation Menu
Toggle navigation
[] 
[Sign in] 
Appearance settings
Search or jump to...
# Search code, repositories, users, issues, pull requests...
 
Search
Clear
[Search syntax tips] 
# Provide feedback
 
We read every piece of feedback, and take your input very seriously.
Include my email address so I can be contacted
CancelSubmit feedback
# Saved searches
## Use saved searches to filter your results more quickly
 
Name
Query
To see all available qualifiers, see our[documentation].
CancelCreate saved search
[Sign in] 
[Sign up] 
Appearance settings
Resetting focus
You signed in with another tab or window.[Reload] to refresh your session.You signed out in another tab or window.[Reload] to refresh your session.You switched accounts on another tab or window.[Reload] to refresh your session.Dismiss alert
{{ message }}
# Actions for Discord
Actions
Outputs a message to Discord
0.4.0
Latest
By[Ilshidur] 
[Star457(457)] You must be signed in to star a repository
Uselatest version
Choose a version
## Tags
2(2)
[continuous-integration] [ch

Title: How to host a bot with Docker and GitHub Actions on Ubuntu VPS
URL: https://www.pythondiscord.com/pages/guides/python-guides/docker-hosting-guide/
Text: Python Discord | How to host a bot with Docker and GitHub Actions on Ubuntu VPS
[**Edit on GitHub] 
# How to host a bot with Docker and GitHub Actions on Ubuntu VPS
## Contents[&para;] 
1. [You will learn] 
2. [Introduction] 
3. [Installing Docker] 
4. [Creating Dockerfile] 
5. [Building Image and Running Container] 
6. [Creating Volumes] 
7. [Using GitHub Actions for full automation] ## You will learn how to[&para;] 
* write Dockerfile
* build Docker image and run the container
* use Docker Compose
* make docker keep the files throughout the container's runs
* parse environment variables into container
* use GitHub Actions for automation
* set up self-hosted runner
* use runner secrets## Introduction[&para;] 
Let's say you have got a nice discord bot written in Python and you have a VPS to host it on. Now the only question is
how to run it 24/7. You might have been suggested to use*screen multiplexer*, but it has some disadvantages:
1. Every time you update the bot you have to SSH to your server, attach to screen, shutdown the bot, run`git pull`and
run the bot again. You

Title: Actions · celarye/discord-bot - GitHub
Author: celarye
URL: https://github.com/celarye/discord-bot/actions
Text: Actions ·celarye/discord-bot ·GitHub
[Skip to content] 
## Navigation Menu
Toggle navigation
[] 
[Sign in] 
Appearance settings
Search or jump to...
# Search code, repositories, users, issues, pull requests...
 
Search
Clear
[Search syntax tips] 
# Provide feedback
 
We read every piece of feedback, and take your input very seriously.
Include my email address so I can be contacted
CancelSubmit feedback
# Saved searches
## Use saved searches to filter your results more quickly
 
Name
Query
To see all available qualifiers, see our[documentation].
CancelCreate saved search
[Sign in] 
[Sign up] 
Appearance settings
Resetting focus
You signed in with another tab or window.[Reload] to refresh your session.You signed out in another tab or window.[Reload] to refresh your session.You switched accounts on another tab or window.[Reload] to refresh your session.Dismiss alert
{{ message }}
[celarye] /**[discord-bot] **Public
* [Notifications] You must be signed in to change notification settings
* [Fork0] 
* [Star3] 
Automate your workflow from idea to production
GitHub Actions makes it easy to automate all your software wo

Title: Self-hosted runners reference - GitHub Docs
URL: https://docs.github.com/actions/reference/runners/self-hosted-runners
Text: Self-hosted runners reference - GitHub Docs
[Skip to main content] 
[GitHub Docs] 
Version:Free, Pro, &amp; Team
Search or ask Copilot
Search or askCopilot
Select language: current language is English
Search or ask Copilot
Search or askCopilot
Open menu
Open Sidebar
# Self-hosted runners reference
Find information about setting up and using self-hosted runners.
View page as Markdown
## In this article
## [Requirements for self-hosted runner machines] 
You can use a machine as a self-hosted runner as long as it meets these requirements:
* You can install and run the self-hosted runner application on the machine. See[Supported operating systems] and[Supported processor architectures].
* The machine can communicate with GitHub Actions.
* The machine has enough hardware resources for the type of workflows you plan to run. The self-hosted runner application itself only requires minimal resources.
* If you want to run workflows that use Docker container actions or service containers, you must use a Linux machine and Docker must be installed.### [Supported operating systems] 
#### [Linux] 
* Red Hat Enterp

Title: Autoscaling with self-hosted runners - GitHub Docs
Author: 
Published Date: 2025-06-04T00:00:00.000Z
URL: https://docs.github.com/en/actions/hosting-your-own-runners/managing-self-hosted-runners/autoscaling-with-self-hosted-runners
Text: Self-hosted runners reference - GitHub Docs
[Skip to main content] 
[GitHub Docs] 
Version:Free, Pro, &amp; Team
Search or ask Copilot
Search or askCopilot
Select language: current language is English
Search or ask Copilot
Search or askCopilot
Open menu
Open Sidebar
# Self-hosted runners reference
Find information about setting up and using self-hosted runners.
View page as Markdown
## In this article
## [Requirements for self-hosted runner machines] 
You can use a machine as a self-hosted runner as long as it meets these requirements:
* You can install and run the self-hosted runner application on the machine. See[Supported operating systems] and[Supported processor architectures].
* The machine can communicate with GitHub Actions.
* The machine has enough hardware resources for the type of workflows you plan to run. The self-hosted runner application itself only requires minimal resources.
* If you want to run workflows that use Docker container actions or service containers, you must u

Title: Autoscaling with self-hosted runners - GitHub Enterprise Cloud Docs
Author: 
Published Date: 2025-06-04T00:00:00.000Z
URL: https://docs.github.com/en/enterprise-cloud@latest/actions/hosting-your-own-runners/managing-self-hosted-runners/autoscaling-with-self-hosted-runners
Text: Self-hosted runners reference - GitHub Enterprise Cloud Docs
[Skip to main content] 
[GitHub Docs] 
Version:Enterprise Cloud
Search or ask Copilot
Search or askCopilot
Select language: current language is English
Search or ask Copilot
Search or askCopilot
Open menu
Open Sidebar
# Self-hosted runners reference
Find information about setting up and using self-hosted runners.
View page as Markdown
## In this article
## [Requirements for self-hosted runner machines] 
You can use a machine as a self-hosted runner as long as it meets these requirements:
* You can install and run the self-hosted runner application on the machine. See[Supported operating systems] and[Supported processor architectures].
* The machine can communicate with GitHub Actions.
* The machine has enough hardware resources for the type of workflows you plan to run. The self-hosted runner application itself only requires minimal resources.
* If you want to run workflows that use Docke

Title: Managing self-hosted runners - GitHub Docs
Author: 
Published Date: 2025-06-04T00:00:00.000Z
URL: https://docs.github.com/en/actions/hosting-your-own-runners/managing-self-hosted-runners
Text: Managing self-hosted runners - GitHub Docs
[Skip to main content] 
[GitHub Docs] 
Version:Free, Pro, &amp; Team
Search or ask Copilot
Search or askCopilot
Select language: current language is English
Search or ask Copilot
Search or askCopilot
Open menu
Open Sidebar
# Managing self-hosted runners
You can host your own runners to run workflows in a highly customizable environment.
## [Adding self-hosted runners] 
You can add a self-hosted runner to a repository, an organization, or an enterprise.
## [Running scripts before or after a job] 
Scripts can automatically execute on a self-hosted runner, directly before or after a job.
## [Customizing the containers used by jobs] 
You can customize how your self-hosted runner invokes a container for a job.
## [Configuring the self-hosted runner application as a service] 
You can configure the self-hosted runner application as a service to automatically start the runner application when the machine starts.
## [Using labels with self-hosted runners] 
You can use labels to organize your self-ho

Title: Webhook Action for Discord - GitHub Marketplace
Author: 
Published Date: 2022-08-01T00:00:00.000Z
URL: https://github.com/marketplace/actions/webhook-action-for-discord
Text: Webhook Action for Discord ·Actions ·GitHub Marketplace ·GitHub
[Skip to content] 
## Navigation Menu
Toggle navigation
[] 
[Sign in] 
Appearance settings
Search or jump to...
# Search code, repositories, users, issues, pull requests...
 
Search
Clear
[Search syntax tips] 
# Provide feedback
 
We read every piece of feedback, and take your input very seriously.
Include my email address so I can be contacted
CancelSubmit feedback
# Saved searches
## Use saved searches to filter your results more quickly
 
Name
Query
To see all available qualifiers, see our[documentation].
CancelCreate saved search
[Sign in] 
[Sign up] 
Appearance settings
Resetting focus
You signed in with another tab or window.[Reload] to refresh your session.You signed out in another tab or window.[Reload] to refresh your session.You switched accounts on another tab or window.[Reload] to refresh your session.Dismiss alert
{{ message }}
# Webhook Action for Discord
Actions
Use a Discord Webhook to pint a message to Discord
0.4.2
Latest
By[OneLiteFeatherNET] 
[Star0(0)] You must be si


```
```

---

## Assistant (Plan · big-pickle · 4.4s)



Based on my research, here are the most common solutions for automated Discord bot deployment on a Debian home server:

## **1. GitHub Webhooks + Simple Script (Recommended for simplicity)**
- Set up a webhook endpoint on your server
- GitHub sends POST request when you push changes
- Script runs `git pull` and restarts the bot service
- Minimal setup, works with existing systemd service

## **2. Git Hooks (Bare repo approach)**
- Create a bare git repository on server
- Use post-receive hook to deploy to working directory
- Automatically triggers on `git push`
- No external dependencies

## **3. GitHub Actions + Self-hosted Runner**
- Install GitHub Actions runner on your Debian server
- Create workflow file to pull changes and restart service
- More complex but offers CI/CD features
- Good for testing, multiple environments

## **4. PM2 Process Manager**
- Use PM2's deployment system
- Handles process management and auto-restart
- Built-in deployment configuration
- Node.js focused but works with Python bots

## **5. Dedicated Auto-deployment Tools**
- Tools like Git-Auto-Deploy (Python HTTP server)
- Olipo186/Git-Auto-Deploy: 1.4k stars, handles webhooks
- Configurable via JSON/YAML

**For your use case, I'd recommend option #1 (GitHub Webhooks)** as it's the simplest to set up and maintain for a single Discord bot.

Would you like me to create a detailed implementation plan for any of these approaches?

---

## User

Tell me about the pm2 deployment system. I plan to use pm2 as the tool to run this bot (as I have it installed there also for other apps)  but i didn';t know its so robust?

---

## Assistant (Plan · big-pickle · 14.4s)



```
Tool: websearch

**Input:**
```json
{
  "query": "PM2 deployment system discord bot git pull auto restart tutorial 2026",
  "numResults": 8
}
```
**Output:**
```
Title: How to Auto Restart Discord Bot After GitHub Changes (2025)
Author: Cybrancee
Published Date: 2025-10-26T00:00:00.000Z
URL: https://www.youtube.com/watch?v=bTB28-Ge-vc
Text: In this video, we explain how you can automatically restart your Discord Bot after pushing changes to Git!\n\n🌐 Knowledge Base Guide:\nhttps://cybrancee.com/learn/knowledge...\n\n🌐 Website Links:\nWebsite: https://cybrancee.com/\nGame Server Hosting: https://cybrancee.com/game-server-hos...\nMinecraft Server Hosting: https://cybrancee.com/games/minecraft...\n\n🔗 Social Media Links:\nDiscord: / discord \nReddit: / cybrancee_hosting \nFacebook: / cybrancee \nX: / cybrancee
| view_count: 113 views | short_view_count: 113 views | num_likes: 3 likes | num_subscribers: 581 | duration: 2 minutes 10 seconds

Title: Deployment - PM2
URL: https://pm2.keymetrics.io/docs/usage/deployment/
Text: PM2 - Deployment
# Deployment
## Deployment System
PM2 features a simple but powerful deployment system that allows to provision and update applications in production environment. This is great when you want to deploy applications on a baremetal server in one or many servers at once.
```
`&gt;pm2 deploy &lt;&lt;configuration\_file&gt;&gt; &lt;&lt;environment&gt;&gt; &lt;&lt;command&gt;Commands:
setup run remote setup commands
update update deploy to the latest release
revert[n] revert to[n]th last deployment or 1
curr[ent] output current release commit
prev[ious] output previous release commitexec|run &lt;cmd&gt; execute the given &lt;cmd&gt;
list list previous deploy commits[ref] deploy to[ref], the"ref"setting, or latest tag`
```
### Deployment Configuration
To configure the deployment system, add a`deploy`attribute to the Application Configuration File:
```
`module.exports={apps:[{script:'api.js',},{script:'worker.js'}],// Deployment Configurationdeploy:{production:{"user":"ubuntu","host":["192.168.0.13","192.168.0.14","192.168.0.15"],"ref":"origin/master","repo":"git@github.com:Username/repository.git","path":"/var/www/my-repository","post-de

Title: Deploying Node.js Application on VPS with PM2 - Senko Digital Wiki
Author: 
Published Date: 2025-12-06T00:00:00.000Z
URL: https://wiki.senko.digital/vps/nodejs-pm2-deploy
Text: [Skip to content] 

Menu

Return to top

# Deploying Node.js Application on VPS with PM2 [​] 

In this guide, we'll cover the process of deploying a Node.js application on a VPS server using the PM2 process manager to ensure reliability, automatic restart, and application scaling.

## What is PM2 and why you should use it [​] 

PM2 (Process Manager 2) is an advanced process manager for Node.js applications that provides:

- Automatic restart when an application crashes
- Load balancing through clustering
- Real-time process monitoring
- Log management
- Automatic startup on system boot
- Zero-downtime deployment

## Prerequisites [​] 

- VPS server with Linux (Ubuntu 24 is used as an example)
- Root access
- Basic knowledge of Linux command line
- Node.js project ready for deployment

## Installing Node.js and npm [​] 

First, let's install Node.js and npm using NVM (Node Version Manager), which allows you to easily switch between different Node.js versions.

bash

```
# Install curl if you don't have it
sudo apt update
sudo apt install curl

# Ins

Title: How to Make Automatically Restart Discord Bot on Crashes - YouTube
Author: Athi Tech
Published Date: 2023-06-12T00:00:00.000Z
URL: https://www.youtube.com/watch?v=MZfYTTlkpQk
Text: How to make my Discord Bot restart automatically when it Crashes. Don't let crashes interrupt your Discord bot's operation! In this comprehensive tutorial, we'll guide you through the process of automating restarts for your Discord bot using PM2. By configuring PM2 to monitor your bot's execution, you can ensure that it restarts automatically whenever a crash occurs. Say goodbye to manual restarts and downtime, and keep your Discord bot up and running flawlessly. Follow our step-by-step instructions and enjoy the peace of mind that comes with a seamlessly functioning bot.\n\nSocial Media:-\n-----------------------\nFacebook - @athitechofficial\nInstagram - @athitech_official\n============================================*\nThanks for Watching...\nPlease, Like, Comment, and Subscribe to Our Channel. :)\n============================================*
| view_count: 1,195 views | short_view_count: 1.1K views | num_likes: 8 | num_subscribers: 25 thousand

Title: Restart Strategies - PM2
URL: https://pm2.keymetrics.io/docs/usage/restart-strategies/
Text: PM2 - Restart Strategies
# Restart Strategies
## Restart strategies
When starting application with PM2, applications are automatically restarted on auto exit, event loop empty (node.js) or when application crash.
But you can also configure extra restart strategies like:
* Restart app at a specified CRON time
* Restart app when files have changed
* Restart when app reach a memory threshold
* Delay a start and automatic restart
* Disable auto restart (apps are always restarted with PM2 when crashing or exiting by default)
* Restart application automatically at a specific exponential increasing time## Restart at cron time
Via CLI:
```
`$pm2 start app.js--cron-restart="0 0 \* \* \*"# Or when restarting an app$pm2 restart app--cron-restart="0 0 \* \* \*"`
```
Via configuration file, use the`cron\_restart`attribute:
```
`module.exports={apps :[{name:'Business News Watcher',
script:'app.js',
instances: 1,
cron\_restart:'0 0 \* \* \*',env:{NODE\_ENV:'development'},
env\_production:{NODE\_ENV:'production'}}]}`
```
To disable cron restart:
```
`pm2 restart app--cron-restart0`
```
## Restart on file change
PM2 can automatically restart your 

Title: discord.js Guide
Author: 
Published Date: 2025-09-01T00:00:00.000Z
URL: https://discordjs.guide/improving-dev-environment/pm2
Text: PM2 | discord.js
[discord.js Guide] 
[discord.js Guide] 
Search
⌘K
discord.js
The discord.js guide
[FAQ] [Updating to v14] [Documentation] [Introduction] 
Setup
Getting Started
Your App
Creating Your App
Additional Features
Slash Commands
Other Interactions
Interactive Components
[Display Components] 
More To Know
Popular Topics
[Audit Logs] [Canvas] [Collectors] [Common Errors] [Formatters] [Gateway Intents] [Message Embeds] [Partials] [Permissions] [Permissions (extended)] [Reactions] [Threads] [Webhooks] 
Improving Your Dev Environment
[Package Scripts] [PM2] 
Additional Info
Miscellaneous
Persisting Data
[Keyv] 
[Sequelize] 
Advanced Concepts
[OAuth2] 
[App Sharding] 
PM2
Improving Your Dev Environment
# PM2
PM2 is a process manager. It manages your applications&#x27; states, so you can start, stop, restart, and delete processes. It offers features such as monitoring running processes and setting up a &quot;start with operating system&quot; (be that Windows, Linux, or Mac) so your processes start when you boot your system.
## [Installation] 
You can install PM2 via the following command:


Title: PM2 - Startup Script
Author: 
Published Date: 2025-09-05T00:00:00.000Z
URL: https://pm2.keymetrics.io/docs/usage/startup
Text: PM2 - Startup Script
# Startup Script
## Persistent applications: Startup Script Generator
PM2 can generate startup scripts and configure them in order to keep your process list intact across expected or unexpected machine restarts.
* **systemd**: Ubuntu &gt;= 16, CentOS &gt;= 7, Arch, Debian &gt;= 7
* **upstart**: Ubuntu ==&gt; 14
* **launchd**: Darwin, MacOSx
* **openrc**: Gentoo Linux, Arch Linux
* **rcd**: FreeBSD
* **systemv**: Centos 6, Amazon Linux
These init systems are automatically detected by PM2 with the`pm2 startup`command.
### Generating a Startup Script
To automatically generate and configuration a startup script just type the command (without sudo)`pm2 startup`:
```
`$pm2 startup[PM2] You have to run thiscommandas root. Execute the followingcommand:sudosu-c"env PATH=$PATH:/home/unitech/.nvm/versions/node/v14.3/bin pm2 startup &lt;distribution&gt; -u &lt;user&gt; --hp &lt;home-path&gt;`
```
Then copy/paste the displayed command onto the terminal:
```
`sudosu-c"env PATH=$PATH:/home/unitech/.nvm/versions/node/v14.3/bin pm2 startup &lt;distribution&gt; -u &lt;user&gt; --hp &lt;home-pat

Title: Setting up auto-restart using pm2 on Linux — Red - Read the Docs
URL: https://edu-discordbot.readthedocs.io/en/stable/autostart_pm2.html
Text: Setting up auto-restart using pm2 on Linux &mdash; Red - Discord Bot 3.3.10 documentation
* [Docs] &raquo;
* Setting up auto-restart using pm2 on Linux
* [Edit on GitHub] 
# Setting up auto-restart using pm2 on Linux[¶] 
Note
This guide is for setting up PM2 on a Linux environment. This guide assumes that you already have a working Red instance.
## Installing PM2[¶] 
Start by installing Node.JS and NPM via your favorite package distributor. From there run the following command:
`npminstallpm2-g`
After PM2 is installed, run the following command to enable your Red instance to be managed by PM2. Replace the brackets with the required information.
You can add additional Red based arguments after the instance, such as`--dev`.
```
pm2 start redbot --name &quot;&lt;Insert a name here&gt;&quot; --interpreter &quot;&lt;Location to your Python Interpreter&gt;&quot; --interpreter-args &quot;-O&quot; -- &lt;Red Instance&gt; --no-prompt
```
```
Arguments to replace.
&lt;Insert a name here&gt;
A name to identify the bot within pm2, this is not your Red instance.
&lt;Location to your Python Inte


```
```

---

## Assistant (Plan · big-pickle · 1.9s)



```
Tool: webfetch

**Input:**
```json
{
  "url": "https://pm2.keymetrics.io/docs/usage/deployment/",
  "format": "markdown"
}
```
**Output:**
```
     

                         PM2 - Deployment     

[![PM2 logo](https://pm2.keymetrics.io/assets/pm2-logo-1.png)](https://pm2.keymetrics.io "Go to home page")

[](# "Close the menu")

[Documentation](https://pm2.keymetrics.io/docs/usage/quick-start/ "Go to Documentation") [Github](https://github.com/Unitech/pm2 "Github Source Code")

[Monitor PM2](https://id.keymetrics.io/api/oauth/register "Get started")

# Deployment

-   [Quick Start](/docs/usage/quick-start/)
    -   [Quick Start](https://pm2.keymetrics.io/docs/usage/quick-start/ "Quick Start")
-   [General](/docs/usage/process-management/)
    -   [Process Management](https://pm2.keymetrics.io/docs/usage/process-management/ "Process Management")
    -   [Restart Strategies](https://pm2.keymetrics.io/docs/usage/restart-strategies/ "Restart Strategies")
    -   [Logs](https://pm2.keymetrics.io/docs/usage/log-management/ "Logs")
    -   [Persistent Application](https://pm2.keymetrics.io/docs/usage/startup/ "Persistent Application")
    -   [Configuration File](https://pm2.keymetrics.io/docs/usage/application-declaration/ "Configuration File")
    -   [Cluster Mode](https://pm2.keymetrics.io/docs/usage/cluster-mode "Cluster Mode")
    -   [PM2 as a Static Server](https://pm2.keymetrics.io/docs/usage/expose/ "PM2 as a Static Server")
    -   [Deployment System](https://pm2.keymetrics.io/docs/usage/deployment/ "Deployment System")
    -   [Environment Variables](https://pm2.keymetrics.io/docs/usage/environment/ "Environment Variables")
    -   [Update PM2](https://pm2.keymetrics.io/docs/usage/update-pm2/ "Update PM2")
-   [Advanced](/docs/usage/process-actions/)
    -   [Graceful Start/Shutdown](https://pm2.keymetrics.io/docs/usage/signals-clean-restart/ "Graceful Start/Shutdown")
    -   [Exposing RPC function](https://pm2.keymetrics.io/docs/usage/process-actions/ "Exposing RPC function")
    -   [Exposing Metrics](https://pm2.keymetrics.io/docs/usage/process-metrics/ "Exposing Metrics")
    -   [PM2 Javascript API](https://pm2.keymetrics.io/docs/usage/pm2-api/ "PM2 Javascript API")
    -   [Monitoring](https://pm2.keymetrics.io/docs/usage/monitoring/ "Monitoring")
    -   [No daemon, Multiple PM2](https://pm2.keymetrics.io/docs/usage/specifics/ "No daemon, Multiple PM2")
    -   [Module System](https://pm2.keymetrics.io/docs/advanced/pm2-module-system/ "Module System")
-   [Integrations](/docs/usage/use-pm2-with-cloud-providers/)
    -   [Docker Integration](https://pm2.keymetrics.io/docs/usage/docker-pm2-nodejs/ "Docker Integration")
    -   [Use PM2 in Cloud Providers](https://pm2.keymetrics.io/docs/usage/use-pm2-with-cloud-providers/ "Use PM2 in Cloud Providers")
    -   [Production Setup with Nginx](https://pm2.keymetrics.io/docs/tutorials/pm2-nginx-production-setup "Production Setup with Nginx")
    -   [Using transpilers with PM2](https://pm2.keymetrics.io/docs/tutorials/using-transpilers-with-pm2 "Using transpilers with PM2")

## Deployment System

PM2 features a simple but powerful deployment system that allows to provision and update applications in production environment. This is great when you want to deploy applications on a baremetal server in one or many servers at once.

```
> pm2 deploy <configuration_file> <environment> <command>

  Commands:
    setup                run remote setup commands
    update               update deploy to the latest release
    revert [n]           revert to [n]th last deployment or 1
    curr[ent]            output current release commit
    prev[ious]           output previous release commit
    exec|run <cmd>       execute the given <cmd>
    list                 list previous deploy commits
    [ref]                deploy to [ref], the "ref" setting, or latest tag
```

### Deployment Configuration

To configure the deployment system, add a `deploy` attribute to the Application Configuration File:

```
module.exports = {
  apps : [{
    script: 'api.js',
  }, {
    script: 'worker.js'
  }],
   
  // Deployment Configuration
  deploy : {
    production : {
       "user" : "ubuntu",
       "host" : ["192.168.0.13", "192.168.0.14", "192.168.0.15"],
       "ref"  : "origin/master",
       "repo" : "git@github.com:Username/repository.git",
       "path" : "/var/www/my-repository",
       "post-deploy" : "npm install"
    }
  }
};
```

**Note**: make sure the application configuration file in the local folder is named either ecosystem.config.js or pm2.config.js, so you don’t need to type the configuration filename for each command.

### Provision remote server

Before provisioning remote server verify that:

-   Remote servers have PM2 installed
-   Remote servers have granted permissions to GIT clone the target repository

Once remote servers have been configured you can start provisioning them:

```
$ pm2 deploy production setup
```

**Note**: as the app configuration file is named ecosystem.config.js or pm2.config.js in the local folder, you do not need to specify the filename each time

### Deploy application

Once the remote server have been provisioned you can now deploy the application:

```
$ pm2 deploy production
```

**Note**: if git report an error that there are local changes but still want to push what is on the remote GIT, you can use the `--force` option to force deployment.

### Rollback to previous deployment

If you need to rollback to previous deployment you can use the `revert` option:

```
# Revert to -1 deployment
$ pm2 deploy production revert 1
```

### Execute a command on each server

To execute a one-time running command you can use the `exec` option:

```
$ pm2 deploy production exec "pm2 reload all"
```

### Specifics

#### Deployment Lifecycle

When deploying with PM2, you can specify what do before/after setup and before/after update:

```
"pre-setup" : "echo 'commands or local script path to be run on the host before the setup process starts'",
"post-setup": "echo 'commands or a script path to be run on the host after cloning the repo'",
"pre-deploy" : "pm2 startOrRestart ecosystem.json --env production",
"post-deploy" : "pm2 startOrRestart ecosystem.json --env production",
"pre-deploy-local" : "echo 'This is a local executed command'"
```

#### Multi host deployment

To deploy to multiple hosts in the same time, you just have to declare each host in an array under the attribute `host`.

```
"host" : ["212.83.163.1", "212.83.163.2", "212.83.163.3"],
```

#### Specifying SSH keys

You just have to add the “key” attribute with path to the public key, see below example :

```
    "production" : {
      "key"  : "/path/to/some.pem", // path to the public key to authenticate
      "user" : "node",              // user used to authenticate
      "host" : "212.83.163.1",      // where to connect
      "ref"  : "origin/master",
      "repo" : "git@github.com:repo.git",
      "path" : "/var/www/production",
      "post-deploy" : "pm2 startOrRestart ecosystem.json --env production"
    },
```

### Troubleshooting

#### SSH clone errors

In most cases, these errors will be caused by `pm2` not having the correct keys to clone your repository. You need to verify at every step that the keys are available.

**Step 1** If you are certain your keys are correctly working, first try running `git clone your_repo.git` on the target server. If it succeeds, move onto the next steps. If it failed, make sure your keys are stored both on the server and on your git account.

**Step 2** By default `ssh-copy-id` copies the default identity, usually named `id_rsa`. If that is not the appropriate key:

```
ssh-copy-id -i path/to/my/key your_username@server.com
```

This adds your public key to the `~/.ssh/authorized_keys` file.

**Step 3** If you get the following error:

```
--> Deploying to production environment
--> on host mysite.com
  ○ hook pre-setup
  ○ running setup
  ○ cloning git@github.com:user/repo.git
Cloning into '/var/www/app/source'...
Permission denied (publickey).
fatal: Could not read from remote repository.

Please make sure you have the correct access rights and that the repository exists.

**Failed to clone**

Deploy failed
```

…you may want to create a ssh config file. This is a sure way to ensure that the correct ssh keys are used for any given repository you’re trying to clone. See [this example](https://gist.github.com/Protosac/c3fb459b1a942f161f23556f61a67d66):

```
# ~/.ssh/config
Host alias
    HostName myserver.com
    User username
    IdentityFile ~/.ssh/mykey
# Usage: `ssh alias`
# Alternative: `ssh -i ~/.ssh/mykey username@myserver.com`

Host deployment
    HostName github.com
    User username
    IdentityFile ~/.ssh/github_rsa
# Usage:
# git@deployment:username/anyrepo.git
# This is for cloning any repo that uses that IdentityFile. This is a good way to make sure that your remote cloning commands use the appropriate key
```

Or, if you configure ssh-agent, it might be possible to solve it. Configure your local ~/.ssh/config as follows

```
# ~/.ssh/config
Host deployment server ip address
  ForwardAgent yes
```

Then run the command below

```
$ ssh-add ~/.ssh/id_rsa # your local private key
```

[Contribute to this page](https://github.com/pm2-hive/pm2-hive.github.io/tree/master/docs/features/deployment.md "Edit Page")

Please enable JavaScript to view the [comments powered by Disqus.](https://disqus.com/?ref_noscript)

[![PM2 logo](https://pm2.keymetrics.io/assets/logo.png)](https://pm2.keymetrics.io "Go to home page")

[Quick start](https://pm2.keymetrics.io/docs/usage/quick-start/ "Go to Quick start") [Documentation](https://pm2.keymetrics.io/docs/usage/pm2-doc-single-page/ "Go to Documentation") [Integrations](https://pm2.keymetrics.io/docs/usage/use-pm2-with-cloud-providers/ "Go to Integrations")

[Get started](https://id.keymetrics.io/api/oauth/register "Get started")

© 2014-2025 PM2. All Rights Reserved.

[Terms of Use](https://pm2.keymetrics.io/assets/terms_conditions.pdf "Open Terms of Use") // [Privacy Policy](https://pm2.keymetrics.io/assets/privacy_policy.pdf "Open Privacy Policy")
```
```

---

## Assistant (Plan · big-pickle · 1.3s)



```
Tool: webfetch

**Input:**
```json
{
  "url": "https://discordjs.guide/improving-dev-environment/pm2",
  "format": "markdown"
}
```
**Output:**
```
PM2 | discord.js

[discord.js Guide](/)

[discord.js Guide](/)

Search

⌘K

discord.js

The discord.js guide

[FAQ](/legacy/popular-topics/faq)[Updating to v14](/legacy/additional-info/changes-in-v14)[Documentation](https://discord.js.org/docs)[Introduction](/legacy)

Setup

Getting Started

Your App

Creating Your App

Additional Features

Slash Commands

Other Interactions

Interactive Components

[Display Components](/legacy/popular-topics/display-components)

More To Know

Popular Topics

[Audit Logs](/legacy/popular-topics/audit-logs)[Canvas](/legacy/popular-topics/canvas)[Collectors](/legacy/popular-topics/collectors)[Common Errors](/legacy/popular-topics/errors)[Formatters](/legacy/popular-topics/formatters)[Gateway Intents](/legacy/popular-topics/intents)[Message Embeds](/legacy/popular-topics/embeds)[Partials](/legacy/popular-topics/partials)[Permissions](/legacy/popular-topics/permissions)[Permissions (extended)](/legacy/popular-topics/permissions-extended)[Reactions](/legacy/popular-topics/reactions)[Threads](/legacy/popular-topics/threads)[Webhooks](/legacy/popular-topics/webhooks)

Improving Your Dev Environment

[Package Scripts](/legacy/improving-dev-environment/package-json-scripts)[PM2](/legacy/improving-dev-environment/pm2)

Additional Info

Miscellaneous

Persisting Data

[Keyv](/legacy/keyv/keyv)

[Sequelize](/legacy/sequelize)

Advanced Concepts

[OAuth2](/legacy/oauth2/oauth2)

[App Sharding](/legacy/sharding)

PM2

Improving Your Dev Environment

# PM2

PM2 is a process manager. It manages your applications' states, so you can start, stop, restart, and delete processes. It offers features such as monitoring running processes and setting up a "start with operating system" (be that Windows, Linux, or Mac) so your processes start when you boot your system.

## [Installation](#installation)

You can install PM2 via the following command:

npm

yarn

pnpm

bun

```
npm install --global pm2
```

## [Starting your app](#starting-your-app)

After you install PM2, the easiest way you can start your app is by going to the directory your bot is in and then run the following:

```
pm2 start your-app-name.js
```

### [Additional notes](#additional-notes)

The `pm2 start` script allows for more optional command-line arguments.

-   `--name`: This allows you to set the name of your process when listing it up with `pm2 list` or `pm2 monit`:

```
pm2 start your-app-name.js --name "Some cool name"
```

-   `--watch`: This option will automatically restart your process as soon as a file change is detected, which can be useful for development environments:

```
pm2 start your-app-name.js --watch
```

The `pm2 start` command can take more optional parameters, but only these two are relevant. If you want to see all the parameters available, you can check the documentation of pm2 [here](https://pm2.keymetrics.io/docs/usage/pm2-doc-single-page/).

Once the process launches with pm2, you can run `pm2 monit` to monitor all console outputs from the processes started by pm2. This accounts for any `console.log()` in your code or outputted errors.

In a similar fashion to how you start the process, running `pm2 stop` will stop the current process without removing it from PM2's interface:

```
pm2 stop your-app-name.js
```

## [Setting up booting with your system](#setting-up-booting-with-your-system)

Perhaps one of the more useful features of PM2 is being able to boot up with your Operating System. This feature will ensure that your bot processes will always be started after an (unexpected) reboot (e.g., after a power outage).

The initial steps differ per OS. In this guide, we'll cover those for Windows and Linux/macOS.

### [Initial steps for Windows](#initial-steps-for-windows)

It is recommended to use `pm2-installer`. Follow the steps over at their [`GitHub`](https://github.com/jessety/pm2-installer).

### [Initial steps for Linux/macOS](#initial-steps-for-linuxmacos)

You'll need a start script, which you can get by running the following command:

```
# Detects the available init system, generates the config, and enables startup system
pm2 startup
```

Or, if you want to specify your machine manually, select one of the options with the command:

```
pm2 startup [ubuntu | ubuntu14 | ubuntu12 | centos | centos6 | arch | oracle | amazon | macos | darwin | freesd | systemd | systemv | upstart | launchd | rcd | openrc]
```

The output of running one of the commands listed above will output a command for you to run with all environment variables and options configured.

**Example output for an Ubuntu user:**

```
[PM2] You have to run this command as root. Execute the following command:
      sudo su -c "env PATH=$PATH:/home/user/.nvm/versions/node/v8.9/bin pm2 startup ubuntu -u user --hp /home/user
```

After running that command, you can continue to the next step.

### [Saving the current process list](#saving-the-current-process-list)

To save the current process list so it will automatically get started after a restart, run the following command:

```
pm2 save
```

To disable this, you can run the following command:

```
pm2 unstartup
```

[

Package Scripts

Previous Page

](/legacy/improving-dev-environment/package-json-scripts)[

Understanding async/await

Next Page

](/legacy/additional-info/async-await)

### On this page

[Installation](#installation)[Starting your app](#starting-your-app)[Additional notes](#additional-notes)[Setting up booting with your system](#setting-up-booting-with-your-system)[Initial steps for Windows](#initial-steps-for-windows)[Initial steps for Linux/macOS](#initial-steps-for-linuxmacos)[Saving the current process list](#saving-the-current-process-list)
```
```

---

## Assistant (Plan · big-pickle · 7.5s)



PM2's deployment system is indeed quite robust! Here's what makes it powerful for your Discord bot use case:

## **PM2 Deployment System Overview**

PM2 deployment is a **git-based deployment system** that automates the entire process of pulling changes and restarting applications. It's designed specifically for scenarios like yours.

### **Key Features:**
- **Git-based**: Automatically pulls from your git repository
- **Multi-server**: Deploy to multiple servers simultaneously  
- **Zero-downtime**: Can restart without service interruption
- **Rollback capability**: Easy revert to previous deployments
- **Lifecycle hooks**: Run commands before/after deployment

### **How It Works:**
1. You create an `ecosystem.config.js` file with deployment settings
2. PM2 connects to your server via SSH
3. It runs `git pull` to get latest changes
4. Executes post-deploy commands (like `npm install` or restarting)
5. Manages the process with PM2's monitoring

### **Example Configuration for Discord Bot:**
```javascript
module.exports = {
  apps: [{
    name: 'discord-bot',
    script: 'bot.js',
    interpreter: 'python',  // if Python bot
  }],
  
  deploy: {
    production: {
      user: 'your-username',
      host: 'your-server-ip',
      ref: 'origin/main',
      repo: 'git@github.com:username/discord-bot.git',
      path: '/home/username/discord-bot',
      'post-deploy': 'pip install -r requirements.txt && pm2 restart ecosystem.config.js --env production'
    }
  }
};
```

### **Commands You'd Use:**
```bash
# Initial setup
pm2 deploy production setup

# Deploy changes
pm2 deploy production

# Rollback if needed
pm2 deploy production revert 1
```

### **Benefits for Your Use Case:**
- **No SSH needed** after initial setup
- **Automatic dependency installation**
- **Process management** (auto-restart on crashes)
- **Easy rollbacks** if something breaks
- **Works with existing PM2 setup**

Since you already have PM2 installed for other apps, this would integrate seamlessly with your current workflow. The learning curve is minimal and it solves exactly the problem you described.

Would you like me to create a detailed implementation plan for setting this up with your Discord bot?

---

