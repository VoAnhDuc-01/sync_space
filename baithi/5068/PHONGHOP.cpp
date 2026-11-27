#include<bits/stdc++.h>
using namespace std;
int n,b[111],l[1111],a[111];
bool xet(int i,int j){
	return b[i]<b[j];
}
void laydulieu(){
	cin>>n;
	for(int i=1;i<=n;i++){
		cin>>a[i]>>b[i];
	}
}
void xuly(){
	int dem=0;
	sort(a,a+n,xet);
	l[0]=1;
for(int i=1;i<=n;i++){
	for(int j=1;j<i;j++){
		if(a[i]<b[j] and l[i]<l[j]+1)
			l[i]=1;
	}
}
for(int i=1;i<=n;i++){
	if(l[i]==1)
		dem++;
	}
	cout<<dem-1;
}
int main(){
	ios_base::sync_with_stdio();
	cin.tie();
	cout.tie();
	laydulieu();
	xuly();
	freopen("PHONGHOP.INP","r",stdin);
	freopen("PHONGHOP.OUT","w",stdout);
	
}
