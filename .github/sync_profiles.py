"""Refresh independent public snapshots, preserving each last successful section."""
import datetime as dt
import json, os, re, urllib.request
from pathlib import Path

path = Path('content/profiles.js')
prefix = 'const profileData = '
def request(url, query=None, headers=None):
    data = json.dumps({'query':query}).encode() if query else None
    req = urllib.request.Request(url, data, {'User-Agent':'Kalpesh-Portfolio/1.0','Content-Type':'application/json', **(headers or {})})
    with urllib.request.urlopen(req, timeout=18) as resp:
        result = json.load(resp)
    return result['data'] if query else result

def number(n):
    if type(n) is not int or not 0 <= n < 10**9:
        raise ValueError('invalid count')
    return n

def text(s, limit=100):
    if not isinstance(s,str) or not s.strip():
        raise ValueError('missing text')
    return ' '.join(s.split())[:limit]

def github():
    obj=request('https://api.github.com/users/Kalpesh-18')
    return [number(obj[k]) for k in ('public_repos','followers','following')]

def contributions():
    obj=request('https://api.github.com/graphql','''{user(login:"Kalpesh-18"){contributionsCollection{
        contributionCalendar{weeks{contributionDays{date contributionCount}}}}}}''',
        {'Authorization':'Bearer '+os.environ['GH_TOKEN']})
    weeks=obj['user']['contributionsCollection']['contributionCalendar']['weeks']
    days=sorted((dt.date.fromisoformat(d['date']),number(d['contributionCount'])) for w in weeks for d in w['contributionDays'])
    if len(days)<350 or (days[-1][0]-days[0][0]).days!=len(days)-1:
        raise ValueError('incomplete calendar')
    best=run=0
    for _,n in days:
        run=run+1 if n else 0
        best=max(best,run)
    return [sum(n for _,n in days),best,str(days[0][0]),str(days[-1][0])]

def leet(query):
    return request('https://leetcode.com/graphql/', '{matchedUser(username:"kalpesh-ahire18"){'+query+'}}')['matchedUser']

def solved():
    data=leet('submitStatsGlobal { acSubmissionNum { difficulty count } }')
    counts={d['difficulty']:number(d['count']) for d in data['submitStatsGlobal']['acSubmissionNum']}
    result=[counts[k] for k in ('Easy','Medium','Hard')]
    if not sum(result) or sum(result)!=counts['All']:
        raise ValueError('inconsistent total')
    return result

def skills():
    u=leet('''languageProblemCount {languageName problemsSolved}
       tagProblemCounts {advanced {tagName problemsSolved} intermediate {tagName problemsSolved} fundamental {tagName problemsSolved}}
       badges { displayName }''')
    def pairs(rows,key):
        ranked=sorted([[text(x[key]),number(x['problemsSolved'])] for x in rows],key=lambda p:-p[1])
        if not ranked or not ranked[0][1]:
            raise ValueError('empty profile')
        return ranked
    return dict(topics=pairs([x for group in u['tagProblemCounts'].values() for x in group],'tagName')[:9],
                langs=pairs(u['languageProblemCount'],'languageName')[:6],
                badges=[text(x['displayName']) for x in u['badges']][:8])

def articles():
    result=request('https://gql.hashnode.com/','''{ publication(host:"supernova.hashnode.dev") {
        posts(first: 12) {nodes { title slug publishedAt brief readTimeInMinutes }} }}''')
    data=[]
    for post in result['publication']['posts']['nodes']:
        slug=post['slug']
        if not re.fullmatch('[a-zA-Z0-9_-]+',slug):
            raise ValueError('invalid slug')
        month=dt.date.fromisoformat(post['publishedAt'][:10]).strftime('%b %Y')
        summary=text(post['brief'],500)
        if len(summary)>155:
            summary=summary[:155].rsplit(' ',1)[0]+'…'
        data.append([text(post['title'],200),slug,month+' · '+str(number(post['readTimeInMinutes']))+' min',summary])
    if not data:
        raise ValueError('empty feed')
    return data

def refresh(data, providers):
    passed=0
    for key,fn in providers.items():
        try:
            value=fn()
            if data.get(key,{}).get('value')!=value:
                data[key]={'date':str(dt.datetime.now(dt.timezone.utc).date()),'value':value}
            passed+=1
            print(key,'checked')
        except Exception as err:
            print('::warning::'+key+' unavailable ('+type(err).__name__+'). Keeping saved data.')
    return passed

if __name__=='__main__':
    data=json.loads(path.read_text().removeprefix(prefix).strip().removesuffix(';'))
    if not refresh(data,dict(github=github,contributions=contributions,solved=solved,skills=skills,articles=articles)):
        raise SystemExit('All providers unavailable. No snapshots changed.')
    path.write_text(prefix+json.dumps(data,sort_keys=True,indent=2).replace('<',r'\u003c')+';\n')
