#include <bits/stdc++.h>
using namespace std;
string s;
int q,x,y;
void XuLi()
{
	cin>>x>>y;
	int i = x-1;
	int j = y-1;
	for (int k=0;k<s.size();k++)
	{
		if (s[i] != s[j])
		{
			cout<<0<<endl;
			return;
		}
		else
		{
			i++;
			j--;
		}
		if (i==j)
		{
			cout<<1<<endl;
			return;
		}
	}
}
int main()
{
	ios_base::sync_with_stdio();
	cin.tie(0);
	cout.tie(0);
	freopen("SACH.INP","r",stdin);
	freopen("SACH.OUT","w",stdout);
	cin>>s>>q;
	while(q>0){
	XuLi();
	q--;
	}
}
