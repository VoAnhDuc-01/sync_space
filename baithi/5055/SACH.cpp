#include<bits/stdc++.h>
using namespace std;

string s;
int Q,x,y;

bool doixung(int x, int y, string s){
	int mid;
	if((x+y)%2==1)mid=((x+y-1)/2);
	else mid=(x+y)/2;
	for(int i=mid; i>=x; i--){
		if(s[i]==s[y-i+x])continue;
		else return false;
	}
	return true;
}

int main(){
	ios_base::sync_with_stdio(false);
	cin.tie(0);
	cout.tie(0);
	freopen("SACH.INP","r",stdin);
	freopen("SACH.OUT","w",stdout);
	getline(cin,s);
	s="*"+s;
	cin>>Q;
	while(Q--){
		cin>>x>>y;
		if(doixung(x,y,s))cout<<1<<"\n";
		else cout<<0<<"\n";
	}
	return 0;
}
