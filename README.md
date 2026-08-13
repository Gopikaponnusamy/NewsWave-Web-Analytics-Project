# NewsWave Media – Web Analytics Project

## Project Overview

NewsWave Media is an online news and digital media website developed to demonstrate web analytics data collection and analysis using **Matomo** and **GoAccess**.

The project combines client-side analytics and server-side log analysis to understand visitor activity, page views, traffic sources, popular pages, and server requests.

## Objectives

- Configure Matomo for website visitor analytics.
- Configure GoAccess for web-server log analysis.
- Track page views and unique visitors.
- Identify top-performing pages.
- Analyze referrers and traffic sources.
- Compare Matomo and GoAccess results.
- Demonstrate why both analytics tools are useful for a media platform.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Node.js
- Matomo
- GoAccess
- XAMPP
- Apache
- MySQL
- Git & GitHub

## Project Structure

```text
NewsWave/
│
├── index.html
├── article1.html
├── article2.html
├── article3.html
├── sports.html
├── technology.html
├── lifestyle.html
├── subscribe.html
├── style.css
├── server.js
├── access.log
└── README.md
Website Features

The NewsWave website contains:

Home page
Technology section
Sports section
Lifestyle section
Multiple news article pages
Newsletter subscription page
Navigation between different pages
Responsive and modern news-media interface
Task 1 – Analytics Environment Setup & Data Collection
1. Create and Run NewsWave

The NewsWave website was developed using HTML, CSS, JavaScript and Node.js.

The website was run locally using:

http://localhost:3000/

The different pages were connected through navigation links to generate realistic browsing activity.
2. Install XAMPP

XAMPP was used to provide the local server environment.

The following services were started from the XAMPP Control Panel:

Apache
MySQL
3. Install Matomo

Matomo was downloaded and extracted into the XAMPP web directory:

C:\xampp\htdocs\matomo

Matomo was then accessed using:

http://localhost/matomo/
4. Configure Matomo Database

The Matomo installation was connected to the MySQL database running through XAMPP.

The local database configuration used:

Database Server: 127.0.0.1
Login: root
Password: [left blank for the local XAMPP configuration]
Database Name: matomo
Table Prefix: matomo_
Adapter: PDO\MYSQL
Database Engine: MySQL
5. Create Matomo Superuser

A Matomo superuser account was created during installation.

This account is used to access the Matomo administration dashboard and reports.

6. Add NewsWave to Matomo

The NewsWave website was registered in Matomo with:

Website Name: NewsWave
Website URL: http://localhost:3000/

The local website was configured using HTTP because the project runs on the local XAMPP/Node.js environment.
7. Add Matomo Tracking Code

Matomo generated a JavaScript tracking code for NewsWave.

The tracking code was added to the HTML pages before the closing </head> tag.

The tracking code contains functions such as:

_paq.push(['trackPageView']);
_paq.push(['enableLinkTracking']);

and connects the NewsWave website to the local Matomo server:

var u = "//localhost/matomo/";

The tracking code allows Matomo to collect page-view and visitor activity.
8. Verify Matomo Tracking

After adding the tracking code, the NewsWave website was opened and browsed.

Matomo successfully detected the website activity and displayed visitor information in the dashboard.

The Matomo dashboard showed metrics such as:

Visits
Unique visitors
Actions
Page activity
Visitor information
Real-time visitor activity

This confirmed that Matomo was successfully collecting analytics data from NewsWave.

GoAccess Setup
9. Generate Server Access Logs

The NewsWave Node.js server generated an access.log file.

The log records HTTP requests made to the NewsWave website.

Example:

::1 - - [13/Aug/2026:03:57:49 +0000] "GET /subscribe.html HTTP/1.1" 200 6671 "http://localhost:3000/" "Mozilla/5.0 ..."

The access log contains information including:

IP address
Date and time
HTTP method
Requested URL
HTTP status code
Response size
Referrer
Browser/User-Agent
10. Example NewsWave Requests

The access log recorded requests such as:

GET / HTTP/1.1
GET /subscribe.html HTTP/1.1
GET /technology.html HTTP/1.1
GET /sports.html HTTP/1.1
GET /lifestyle.html HTTP/1.1

This provides the server-side data required by GoAccess.
11. Install GoAccess

GoAccess is used to analyze the NewsWave access.log file.

On Windows, GoAccess can be configured using a compatible environment such as Cygwin.

After installation, GoAccess can be verified using:

goaccess --version
12. Generate GoAccess Report

After GoAccess is installed and the NewsWave project directory is accessible, the access log can be analyzed using:

goaccess access.log -o goaccess-report.html --log-format=COMBINED

This generates:

goaccess-report.html

The generated HTML report can be opened in a web browser to view the analytics results.
Task 2 – Traffic Acquisition & User Analysis

The same NewsWave browsing activity is analyzed using both Matomo and GoAccess.

Example browsing session:

Home
  ↓
Technology
  ↓
Article 1
  ↓
Sports
  ↓
Article 2
  ↓
Lifestyle
  ↓
Article 3
  ↓
Subscribe
Page Views

Matomo records page views through its JavaScript tracking code.

GoAccess analyzes requests recorded in the server access log.

Therefore, the values can differ because GoAccess works with server requests, while Matomo focuses on tracked page views.

Unique Visitors

Matomo identifies visitors using its visitor tracking mechanisms.

GoAccess primarily analyzes client IP addresses and server log information.

For local testing, requests may appear from:
::1

which represents the local machine.

Therefore, visitor counts between Matomo and GoAccess may not always be identical.

Referrers

Both tools can provide information about where requests originated.

For example, the access log contains:

"http://localhost:3000/technology.html"
as a referrer for a subsequent page request.

This can be used to understand navigation between NewsWave pages.

Top Pages

Both Matomo and GoAccess can identify popular pages.

Example NewsWave pages include:

/
/technology.html
/sports.html
/lifestyle.html
/article1.html
/article2.html
/article3.html
/subscribe.html

Matomo reports tracked page activity, while GoAccess ranks URLs based on server requests.

Similarities
Both tools provide page-level traffic information.
Both can identify frequently accessed pages.
Both can provide referrer information.
Both can help identify visitor activity.
Both can be used to understand NewsWave traffic patterns.
Differences
Matomo

Matomo is primarily focused on website visitor and behaviour analytics.

It provides:

Visits
Unique visitors
Page views
Referrers
Visitor information
Real-time activity
User behaviour information
GoAccess

GoAccess is primarily focused on server-side log analysis.

It provides:

HTTP requests
Requested URLs
Visitor IPs
Referrers
HTTP status codes
Response sizes
Browser/User-Agent information
Server traffic patterns

GoAccess can therefore reveal server activity that may not appear in the same form in Matomo.
Why Both Tools Are Required

Using both Matomo and GoAccess provides a more complete understanding of a media website.

Matomo answers questions such as:

Who visited the website?
Which pages did visitors view?
How many visitors were recorded?
Where did visitors come from?

GoAccess answers questions such as:

Which URLs were requested?
How many server requests occurred?
Which requests returned errors?
Which pages generated the most server traffic?
Which referrers appeared in the server logs?

For a media platform such as NewsWave, combining both tools helps editorial teams understand content engagement while technical teams can monitor server activity and request behaviour.
Key Findings
NewsWave was successfully configured as a local digital news website.
Matomo was successfully installed using XAMPP, Apache and MySQL.
Matomo successfully detected visitor activity from the NewsWave website.
The Matomo JavaScript tracking code was integrated into the website.
The Node.js server generated an access.log file.
The access log contains HTTP requests, URLs, status codes, referrers and user-agent information.
GoAccess can analyze the access log and generate an HTML analytics report.
Matomo provides detailed visitor-oriented analytics.
GoAccess provides server-oriented analytics.
Differences between the two tools are expected because they collect and process data differently.
Conclusion

The NewsWave Media project demonstrates a hybrid web analytics solution using Matomo and GoAccess.

Matomo provides detailed information about visitors, page views, referrers and user behaviour, while GoAccess analyzes server access logs to reveal HTTP requests, requested pages, referrers, status codes and server traffic.

Using both tools together provides a more complete view of NewsWave's traffic and user activity and demonstrates why combining client-side and server-side analytics is valuable for a digital media platform.
