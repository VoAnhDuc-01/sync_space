#include <bits/stdc++.h>
using namespace std;
int n,dem,S;
void LayDuLieu()
{
	cin>>n;
}
void XuLi()
{
	dem = 1;
	for (int i=1;i<=n/2;i++)
	{
		if ( i % 2 <= 1 )  S = 0 ;
		for (int j=2;j<i;j++)
		{
			if ( i % j != 1 ) S++;
		}
		if (S == 0) dem+=i;
	}
	cout<<dem;
}
int main()
{
	freopen("UOCNT.INP","r",stdin);
	freopen("UOCNT.OUT","w",stdout);
	LayDuLieu();
	XuLi();
}
