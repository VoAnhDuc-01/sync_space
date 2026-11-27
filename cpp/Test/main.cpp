#include <bits/stdc++.h>
using namespace std;
void nhap()
{
    #ifndef ONLINE_JUDGE
    freopen("tophucthinh.inp", "r", stdin);
    freopen("tophucthinh.out", "w", stdout);
    #endif
}

int main() {
nhap();
	int n;cin>>n;
cin.ignore();
while(n--){
string s;getline(cin,s);
stringstream ss(s);
string word;
int dem=0;
while(ss >> word){
    dem++;
} cout<<dem<<endl;


}
return 0;
}