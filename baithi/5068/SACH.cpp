#include<bits/stdc++.h>
using namespace std;
long long x,y,t;
string s;
void XULY(){
	cin>>x>>y;
	long long i=x-1;
	long long j=y-1;
	for(int p=0;p<=s.length();p++){
		if(s[i]!=s[j]){
			cout<<0<<endl;
			return;
		}
		else {
			i++;
			j--;
		}
		if(i==j){
			cout<<1<<endl;
			return;
		}
}
}
int main(){
	ios_base::sync_with_stdio();
	cin.tie();
	cout.tie();
	freopen("SACH.INP","r",stdin);
	freopen("SACH.OUT","w",stdout);
	cin>>s;
	cin>>t;
	while(t>0){
		XULY();
		t--;
}
}
