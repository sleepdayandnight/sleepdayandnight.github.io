---
title: "“hello world！” —— 我的第一篇博客"
date: 2025-10-13 21:30:00
categories:
  - 随笔
tags:
  - 随笔
  - 工具
---
当这个,个人博客,真的被建立之后,“hello world”就似乎真的是我，向网络世界，小心翼翼的打得一声招呼了。<br>挺有意思的。

<!-- more -->

#搭建的过程<br>[Hexo零基础搭建个人博客(详解)](https://blog.csdn.net/qq_53517370/article/details/128908434?spm=1001.2014.3001.5501)<br>[具体的设置看](https://blog.csdn.net/qq_58608526/article/details/124652412?ops_request_misc=%257B%2522request%255Fid%2522%253A%2522064ef9d32bd89d467db33455a36274ed%2522%252C%2522scm%2522%253A%252220140713.130102334..%2522%257D&request_id=064ef9d32bd89d467db33455a36274ed&biz_id=0&utm_medium=distribute.pc_search_result.none-task-blog-2~all~top_positive~default-1-124652412-null-null.142%5Ev102%5Epc_search_result_base8&utm_term=hexo%20github&spm=1018.2226.3001.4187)

其中将生成SSH添加到Github中出现了点问题:<br>由于我的用户目录是中文，而SHH在保存密钥时无法正确处理中文路径，而且路径编码也出现混乱的问题。<br>直接问了AI。<br>它给我的解决方案是：*设置环境变量并验证*

```bash
设置正确的主目录
export HOME="/c/Users/name"
```

```bash
验证路径
echo $HOME
cd ~
pwd
cat ~/.ssh/config
ssh -T git@github.com
```

这个没有奏效<br>于是改成了*指定所有参数（绕过配置文件）*

```bash
ssh -T -p 443 -o IdentityFile="/c/Users/name/.ssh/id_rsa" git@ssh.github.com
```

大致就是如此了。<br>后记：有时候需要用到github会运行不起来，用了微软商店的Watt Toolkit还是比较好用的
