#include<bits/stdc++.h>
using namespace std;
vector<int>c;
bool b[1000];
int a[1000],n;
void nhap(){
	cin>>n;
	for(int i=1;i<=n;i++)
	cin>>a[i];
	int x,y;
	cin>>x>>y;
   a[x].push_back(y);
   a[y].push_back(x);
}
void dfs(int u)
{
	b[u]=1;
    for(int i:c[u])
    if(!b[u])
    dfs(i)
}
void lt(){
	if(!b[u])
	b[u]=0;
	dfs(i)
}
int main(){
		ios_base::sync_with_stdio();
	cin.tie(0);
	cout.tie(0);
		freopen("VANCHUYEN.INP","r",stdin);
	freopen("VANCHUYEN.OUT","w",stdout);
	nhap();
	dfs();
	lt();
}
